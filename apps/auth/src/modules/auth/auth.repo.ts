import { InfoResponse } from "@lidproject/contracts/gen/auth/v1/auth";
import { Injectable } from "@nestjs/common";
import argon2 from "argon2";
import { PrismaService } from "@/infra";
import { emitEvent } from "@/infra/messaging/outbox";
import { Account } from "@/infra/prisma/generated/client";
import { RegisterRequestInput } from "./dto";
import { TokenService } from "./token.service";

@Injectable()
export class AuthRepo {
	constructor(
		private readonly prisma: PrismaService,
		private readonly tokenService: TokenService
	) {}

	async findByEmail(email: string): Promise<Account | null> {
		return await this.prisma.account.findUnique({
			where: { email }
		});
	}

	async create(req: RegisterRequestInput) {
		const { first_name, last_name, password, email, phone } = req;
		const pass = await argon2.hash(password);

		const { account, refreshToken } = await this.prisma.$transaction(async t => {
			const account = await t.account.create({
				data: {
					email,
					phone,
					passwordHash: pass
				},
				select: { id: true }
			});

			await emitEvent(t, "account.created", { id: account.id, first_name, last_name });

			const refreshToken = await this.tokenService.createRefresh(account.id, t);

			return { account, refreshToken };
		});

		return { accountId: account.id, refreshToken };
	}

	async comparePassword(hash: string | null, password: string): Promise<boolean> {
		if (!hash) return false;
		return await argon2.verify(hash, password);
	}

	async account(accountId: string): Promise<InfoResponse | null> {
		const account = await this.prisma.account.findUnique({
			where: { id: accountId },
			select: { id: true, phone: true, email: true }
		});

		return account;
	}
}
