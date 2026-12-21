import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { AuthModule } from "@/modules/auth/auth.module";
import { AppController } from "./app.controller";

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		JwtModule.registerAsync({
			global: true,
			inject: [ConfigService],
			useFactory: (cfg: ConfigService) => ({ secret: cfg.getOrThrow<string>("JWT_USER_SECRET") })
		}),
		AuthModule,
	],
	controllers: [AppController]
})
export class AppModule {}
