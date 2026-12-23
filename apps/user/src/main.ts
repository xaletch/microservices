import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { createGrpcServer, createRmqServer } from "./infra";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const config = app.get(ConfigService);

	createGrpcServer(app, config);
	await createRmqServer(app, config);

	app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

	await app.startAllMicroservices();
	await app.init();
}
void bootstrap();
