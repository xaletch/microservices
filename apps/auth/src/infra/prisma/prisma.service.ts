import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from "./generated/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  constructor(cs: ConfigService) {
    const adapter = new PrismaPg({
      connectionString: cs.getOrThrow<"string">("POSTGRES_DATABASE_URL"),
    });
    super({ adapter });
  }

  async onModuleDestroy() {
    try {
      await this.$connect();
      this.logger.log("DB CONNECTION");
    } catch (err) {
      this.logger.error("CONNECT DATABASE ERROR ", err);
      throw err;
    }
  }

  async onModuleInit() {
    try {
      await this.$disconnect();
      this.logger.log("DB DISCONNECT");
    } catch (err) {
      this.logger.error("DB DISCONNECT ERROR ", err);
      throw err;
    }
  }
}
