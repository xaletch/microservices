import { Injectable } from "@nestjs/common";
import { RegisterRequestInput } from "./dto";
import argon2 from "argon2";
import { Account } from "@/infra/prisma/generated/client";
import { PrismaService } from "@/infra";
import { TokenService } from "./token.service";

@Injectable()
export class AuthRepo {
  constructor(
    private readonly prisma: PrismaService,
    private readonly tokenService: TokenService,
  ) {}

  async findByEmail(email: string): Promise<Account | null> {
    return await this.prisma.account.findUnique({
      where: { email }
    });
  }

  async create(req: RegisterRequestInput) {
    const { first_name, last_name, password, email, phone } = req;
    const pass = await argon2.hash(password);

    const { account, outbox, refreshToken } = await this.prisma.$transaction(async (t) => {
      const account = await t.account.create({
        data: {
          email,
          phone,
          passwordHash: pass,
        },
        select: { id: true }
      });

      const outbox = await t.outbox.create({
        data: {
          type: "account.created",
          payload: { id: account.id, first_name, last_name }
        }
      });
      const refreshToken = await this.tokenService.createRefresh(account.id, t);

      return { account, outbox, refreshToken };
    });

    console.log([[account], [outbox], [refreshToken]]);

    return { accountId: account.id, refreshToken };
  }

  async comparePassword(hash: string | null, password: string, ): Promise<boolean> {
    if (!hash) return false;
    return await argon2.verify(hash, password);
  }
}

