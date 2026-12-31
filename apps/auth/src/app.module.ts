import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { AuthModule } from "@/modules/auth/auth.module";
import { MessagingModule } from "./infra/messaging/messaging.module";
import { PrismaModule } from "./infra/prisma/prisma.module";
import { RpcMetricsModule } from "@lidproject/common";

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		PrismaModule,
		RpcMetricsModule.register(),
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
