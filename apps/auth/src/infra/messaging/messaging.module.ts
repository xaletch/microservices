import { Global, Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { ScheduleModule } from "@nestjs/schedule";
import { MessagingService } from "./messaging.service";
import { OutboxWorker } from "./outbox/_outbox.worker";

@Global()
@Module({
	imports: [
		ScheduleModule.forRoot(),
		ClientsModule.registerAsync([
			{
				name: "EVENTS_CLIENT",
				useFactory: (cfg: ConfigService) => ({
					transport: Transport.RMQ,
					options: {
						urls: [cfg.getOrThrow<string>("RABBITMQ_URL")],
						wildcards: true,
						exchange: "auth.events",
						exchangeType: "topic",
						noAssert: true,
						persistent: true
					}
				}),
				inject: [ConfigService]
			}
		])
	],
	providers: [MessagingService, OutboxWorker],
	exports: [MessagingService]
})
export class MessagingModule {}
