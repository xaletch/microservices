import { createRmqServer } from "@lidproject/common";
import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { createGrpcServer } from "./infra";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const config = app.get(ConfigService);

	createGrpcServer(app, config);
	await createRmqServer(app, { exchange: "auth.events", prefetchCount: 5, retryDelayMs: 30_000 });

	app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

	await app.startAllMicroservices();
	await app.init();
}
void bootstrap();
