import { RpcStatus } from "@lidproject/common";
import {
	AuthResponse,
	InfoResponse,
	LoginRequest,
	LogoutRequest,
	LogoutResponse,
	RefreshRequest
} from "@lidproject/contracts/gen/auth/v1/auth";
import { Injectable } from "@nestjs/common";
import { RpcException } from "@nestjs/microservices";
import argon2 from "argon2";
import { Prisma } from "@/infra/prisma/generated/client";
import { AuthRepo } from "./auth.repo";
import { RegisterRequestInput } from "./dto";
import { TokenService } from "./token.service";

@Injectable()
export class AuthService {
	constructor(
		private readonly authRepo: AuthRepo,
		private readonly tokenService: TokenService
	) {}

	private readonly dummyHash = argon2.hash("hash");

	async register(req: RegisterRequestInput): Promise<AuthResponse> {
		const email = req.email.trim().toLowerCase();

		try {
			const { accountId, refreshToken } = await this.authRepo.create({ ...req, email });

			return {
				access_token: this.tokenService.createAccess({ sub: accountId }),
				refresh_token: refreshToken
			};
		} catch (err) {
			if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002")
				throw new RpcException({
					code: RpcStatus.ALREADY_EXISTS,
					message: "Пользователь с таким email уже зарегистрирован"
				});
			throw err;
		}
	}

	async login(req: LoginRequest): Promise<AuthResponse> {
		const account = await this.authRepo.findByEmail(req.email);

		const hash = account?.passwordHash ?? (await this.dummyHash);
		const isValid = await this.authRepo.comparePassword(hash, req.password);

		if (!account || !isValid)
			throw new RpcException({
				code: RpcStatus.INVALID_ARGUMENT,
				message: "Неверный логин или пароль"
			});

		if (account.isBlocked)
			throw new RpcException({
				code: RpcStatus.PERMISSION_DENIED,
				message: "Аккаунт заблокирован"
			});

		return {
			access_token: this.tokenService.createAccess({ sub: account.id }),
			refresh_token: await this.tokenService.createRefresh(account.id)
		};
	}

	refresh(req: RefreshRequest): Promise<AuthResponse> {
		return this.tokenService.refresh(req.refresh_token);
	}

	logout(data: LogoutRequest): Promise<LogoutResponse> {
		return this.tokenService.logout(data.refresh_token);
	}

	async account(profileId: string): Promise<InfoResponse> {
		const account = await this.authRepo.account(profileId);

		if (!account)
			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				message: "Аккаунт не найден или был удален"
			});

		return account;
	}
}
