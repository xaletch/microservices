import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { AuthModule } from "@/modules/auth/auth.module";
import { PrismaModule } from './infra/prisma/prisma.module';
import { JwtModule } from "@nestjs/jwt";
import { MessagingModule } from './infra/messaging/messaging.module';

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		PrismaModule,
		MessagingModule,
		JwtModule.registerAsync({
			global: true,
			inject: [ConfigService],
			useFactory: (cfg: ConfigService) => ({
				secret: cfg.getOrThrow<string>("JWT_USER_SECRET"),
				signOptions: { expiresIn: "15m" }
			})
		}),
		AuthModule,
	]
})
export class AppModule {}
