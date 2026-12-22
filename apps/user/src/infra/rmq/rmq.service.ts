import { Injectable, Logger } from '@nestjs/common';
import { RmqContext } from '@nestjs/microservices';
import type { Channel, ConsumeMessage } from "amqplib";

@Injectable()
export class RmqService {
  private readonly logger = new Logger(RmqService.name);
  private readonly settled = new WeakSet<ConsumeMessage>();

  ack(ctx: RmqContext): void {
    this.settle(ctx, "ack", (ch, msg) => ch.ack(msg));
  }

  nack(ctx: RmqContext, requeue = false): void {
    this.settle(ctx, requeue ? "nack requeue" : "nack drop", (ch, msg) =>
      ch.nack(msg, false, requeue),
    );
  }

  private settle(
    ctx: RmqContext,
    label: string,
    action: (ch: Channel, msg: ConsumeMessage) => void,
  ): void {
    const msg = ctx.getMessage() as ConsumeMessage | undefined;
    if (!msg) {
      this.logger.warn(`${label}: no message, pattern: ${ctx.getPattern()}`);
      return;
    }

    if (this.settled.has(msg)) return;
    this.settled.add(msg);

    action(ctx.getChannelRef() as Channel, msg);

    const line = `${label}, pattern: ${ctx.getPattern()}, tag: ${msg.fields.deliveryTag}`;
    if (label === "nack drop") this.logger.error(line);
    else if (label === "nack requeue") this.logger.warn(line);
    else this.logger.debug(line);
  }
}
