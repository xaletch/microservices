import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { AuthModule } from "@/modules/auth/auth.module";
import { AppController } from "./app.controller";
import { UserModule } from "./modules/user/user.module";
import { MediaModule } from './modules/media/media.module';

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		JwtModule.registerAsync({
			global: true,
			inject: [ConfigService],
			useFactory: (cfg: ConfigService) => ({ secret: cfg.getOrThrow<string>("JWT_USER_SECRET") })
		}),
		AuthModule,
		UserModule,
		MediaModule
	],
	controllers: [AppController]
})
export class AppModule {}
