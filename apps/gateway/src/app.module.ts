import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { AuthModule } from "@/modules/auth/auth.module";
import { AppController } from "./app.controller";
import { MetricsModule } from "./infra/metrics/metrics.module";
import { StorageModule } from "./infra/storage/storage.module";
import { MediaModule } from "./modules/media/media.module";
import { UserModule } from "./modules/user/user.module";

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		JwtModule.registerAsync({
			global: true,
			inject: [ConfigService],
			useFactory: (cfg: ConfigService) => ({ secret: cfg.getOrThrow<string>("JWT_USER_SECRET") })
		}),
		MetricsModule,
		StorageModule,
		MetricsModule,
		AuthModule,
		UserModule,
		MediaModule
	],
	controllers: [AppController]
})
export class AppModule {}
