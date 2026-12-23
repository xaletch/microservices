import { type INestApplication } from "@nestjs/common";
import { type ConfigService } from "@nestjs/config";
import { MicroserviceOptions, Transport } from "@nestjs/microservices";
import { setupRetryQueues } from "./rmq.topology";

export async function createRmqServer(app: INestApplication, cfg: ConfigService) {
	const url = cfg.getOrThrow<string>("RABBITMQ_URL");
	const queue = cfg.getOrThrow<string>("RABBITMQ_QUEUE");

	await setupRetryQueues(url, queue);

	app.connectMicroservice<MicroserviceOptions>({
		transport: Transport.RMQ,
		options: {
			urls: [url],
			queue: queue,
			exchange: "auth.events",
			exchangeType: "topic",
			prefetchCount: 5,
			wildcards: true,
			noAck: false,
			persistent: true,
			queueOptions: {
				durable: true,
				arguments: {
					"x-dead-letter-exchange": "",
					"x-dead-letter-routing-key": `${queue}.retry`
				}
			}
		}
	});
}
