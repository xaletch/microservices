import { PrismaService } from "@/infra";
import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { randomBytes } from "crypto";
import { JwtPayload } from "./types";
import { AuthResponseInput } from "./dto";
import { RpcException } from "@nestjs/microservices";
import { RpcStatus } from "@lidproject/common";
import { Prisma } from "@/infra/prisma/generated/client";
import { LogoutResponse } from "@lidproject/contracts/gen/auth/v1/auth";

@Injectable()
export class TokenService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}
  private readonly REFRESH_TOKEN_TTL: number = 30;

  async refresh(token: string): Promise<AuthResponseInput> {
    const session = await this.prisma.session.findFirst({
      where: { token },
      select: { id: true, accountId: true, expiresAt: true },
    });

    if (!session || session.expiresAt < new Date()) throw new RpcException({
      code: RpcStatus.UNAUTHENTICATED,
      message: "Токен не нействителен"
    });

    const refreshToken = await this.prisma.$transaction(async (t) => {
      const { count } = await t.session.deleteMany({ where: { id: session.id } });

      if (!count) throw new RpcException({
        code: RpcStatus.UNAUTHENTICATED,
        message: "Токен не нействителен"
      });

      return this.createRefresh(session.accountId, t);
    });

    return {
      access_token: this.createAccess({ sub: session.accountId }),
      refresh_token: refreshToken,
    }
  }
  
  async createRefresh(accountId: string, t: Prisma.TransactionClient = this.prisma): Promise<string> {
    const token = randomBytes(64).toString("hex");

    const expiresAt = new Date(Date.now() + this.REFRESH_TOKEN_TTL * 24 * 60 * 60 * 1000);

    await t.session.create({
      data: {
        token,
        accountId,
        expiresAt,
      }
    });

    return token;
  }

  createAccess(payload: JwtPayload): string {
    return this.jwt.sign(payload, { expiresIn: "15m" })
  }

  async logout(token: string): Promise<LogoutResponse> {
    if (token) await this.prisma.session.deleteMany({ where: { token } });

    return { success: true };
  }
}
