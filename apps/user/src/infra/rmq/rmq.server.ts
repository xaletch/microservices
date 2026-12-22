import { type INestApplication } from "@nestjs/common";
import { type ConfigService } from "@nestjs/config";
import { MicroserviceOptions, Transport } from "@nestjs/microservices";

export function createRmqServer(app: INestApplication, cfg: ConfigService) {
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [cfg.getOrThrow<string>("RABBITMQ_URL")],
      queue: cfg.getOrThrow<string>("RABBITMQ_QUEUE"),
      wildcards: true,
      exchange: "auth.events",
      exchangeType: "topic",
      queueOptions: { durable: true },
      noAck: false,
      prefetchCount: 5,
      persistent: true,
    }
  });
}