import { ValidationPipe, VersioningType } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { GrpcExceptionFilter } from "@shared/filters";
import cookieParser from "cookie-parser";
import { getCorsConfig, swaggerConfig } from "@/config";
import { AppModule } from "./app.module";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const config = app.get(ConfigService);

	app.enableVersioning({
		type: VersioningType.URI,
		defaultVersion: ["1"]
	});

	app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
	app.use(cookieParser(config.getOrThrow<string>("COOKIE_SECRET")));

	app.useGlobalFilters(new GrpcExceptionFilter());
	swaggerConfig(app);
	app.enableCors(getCorsConfig(config));

	const port = config.getOrThrow<number>("HTTP_PORT");
	await app.listen(port);
}
void bootstrap();
