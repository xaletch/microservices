import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { AuthModule } from "@/modules/auth/auth.module";
import { MessagingModule } from "./infra/messaging/messaging.module";
import { MetricsModule } from "./infra/metrics/metrics.module";
import { PrismaModule } from "./infra/prisma/prisma.module";

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		PrismaModule,
		MetricsModule,
		MessagingModule,
		JwtModule.registerAsync({
			global: true,
			inject: [ConfigService],
			useFactory: (cfg: ConfigService) => ({
				secret: cfg.getOrThrow<string>("JWT_USER_SECRET"),
				signOptions: { expiresIn: "15m" }
			})
		}),
		AuthModule
	]
})
export class AppModule {}
