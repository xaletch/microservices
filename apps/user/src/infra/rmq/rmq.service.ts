import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { RmqContext } from "@nestjs/microservices";
import type { Channel, ConsumeMessage } from "amqplib";

@Injectable()
export class RmqService {
	private readonly logger = new Logger(RmqService.name);
	private readonly queue: string;

	constructor(cfg: ConfigService) {
		this.queue = cfg.getOrThrow<string>("RABBITMQ_QUEUE");
	}

	ack(ctx: RmqContext) {
		(ctx.getChannelRef() as Channel).ack(ctx.getMessage() as ConsumeMessage);
	}

	retryOrPark(ctx: RmqContext) {
		const ch = ctx.getChannelRef() as Channel;
		const msg = ctx.getMessage() as ConsumeMessage;

		if (this.attempts(msg) + 1 >= 10) {
			ch.sendToQueue(`${this.queue}.dlq`, msg.content, {
				persistent: true,
				headers: msg.properties.headers
			});
			ch.ack(msg);
			this.logger.error(`PARK IN DLQ: ${ctx.getPattern()}`);
			return;
		}

		ch.nack(msg, false, false);
	}

	private attempts(msg: ConsumeMessage): number {
		const deaths = (msg.properties.headers?.["x-death"] ?? []) as {
			queue: string;
			reason: string;
			count: number;
		}[];
		return deaths.find(d => d.queue === this.queue && d.reason === "rejected")?.count ?? 0;
	}
}
