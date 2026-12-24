import { Global, Module } from "@nestjs/common";
import { ScheduleModule } from "@nestjs/schedule";
import { MessagingService } from "./messaging.service";
import { OutboxWorker } from "./outbox/_outbox.worker";
import { RmqModule } from "@lidproject/common";
import { RMQ_EXCHANGE } from "./constants";

@Global()
@Module({
	imports: [
		ScheduleModule.forRoot(),
		RmqModule.register([RMQ_EXCHANGE]),
		// ClientsModule.registerAsync([
		// 	{
		// 		name: "EVENTS_CLIENT",
		// 		useFactory: (cfg: ConfigService) => ({
		// 			transport: Transport.RMQ,
		// 			options: {
		// 				urls: [cfg.getOrThrow<string>("RABBITMQ_URL")],
		// 				wildcards: true,
		// 				exchange: "auth.events",
		// 				exchangeType: "topic",
		// 				noAssert: true,
		// 				persistent: true
		// 			}
		// 		}),
		// 		inject: [ConfigService]
		// 	}
		// ])
	],
	providers: [MessagingService, OutboxWorker],
	exports: [MessagingService]
})
export class MessagingModule {}
