import { Injectable } from "@nestjs/common";
import { AuthRepo } from "./auth.repo";
import { RegisterRequestInput } from "./dto";
import { RpcException } from "@nestjs/microservices";
import { RpcStatus } from "@lidproject/common";
import { LoginRequest, LogoutRequest, RefreshRequest } from "@lidproject/contracts/gen/auth/v1/auth";
import { TokenService } from "./token.service";
import { JwtService } from "@nestjs/jwt";
import { Prisma } from "@/infra/prisma/generated/client";
import argon2 from "argon2";

@Injectable()
export class AuthService {
  constructor (
    private readonly authRepo: AuthRepo,
    private readonly jwtService: JwtService,
    private readonly tokenService: TokenService,
  ) {}

  private readonly dummyHash = argon2.hash("hash");

  async register(req: RegisterRequestInput) {
    const email = req.email.trim().toLowerCase();
    
    try {
      const { accountId, refreshToken } = await this.authRepo.create({ ...req, email });

      return {
        access_token: this.tokenService.createAccess({ sub: accountId }),
        refresh_token: refreshToken,
      };
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002")
        throw new RpcException({
          code: RpcStatus.ALREADY_EXISTS,
          message: "Пользователь с таким email уже зарегистрирован",
        });
      throw err;
    }
  }

  async login(req: LoginRequest) {
    const account = await this.authRepo.findByEmail(req.email);
    
    const hash = account?.passwordHash ?? (await this.dummyHash);
    const isValid = await this.authRepo.comparePassword(hash, req.password);

    if (!account || !isValid)
      throw new RpcException({
        code: RpcStatus.INVALID_ARGUMENT,
        message: "Неверный логин или пароль",
      });

    if (account.isBlocked)
      throw new RpcException({
        code: RpcStatus.PERMISSION_DENIED,
        message: "Аккаунт заблокирован",
      });

    return {
      access_token: this.tokenService.createAccess({ sub: account.id }),
      refresh_token: await this.tokenService.createRefresh(account.id)
    }
  }

  refresh(req: RefreshRequest) {
    return this.tokenService.refresh(req.refresh_token);
  }

  logout(data: LogoutRequest) {
    return this.tokenService.logout(data.refresh_token);
  }
}
