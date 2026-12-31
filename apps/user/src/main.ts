import { createRmqServer } from "@lidproject/common";
import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { createGrpcServer } from "./infra";
import { AUTH_CONSUMER, MEDIA_CONSUMER } from "./shared/constants";

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const config = app.get(ConfigService);
	
	app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

	createGrpcServer(app, config);
	await createRmqServer(app, AUTH_CONSUMER);
	await createRmqServer(app, MEDIA_CONSUMER);

	await app.startAllMicroservices();
	await app.listen(config.getOrThrow<number>("METRICS_PORT"));
}
void bootstrap();
