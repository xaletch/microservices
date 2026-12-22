import { PrismaService } from "@/infra/prisma/prisma.service";
import { Injectable, Logger } from "@nestjs/common";
import { MessagingService } from "../messaging.service";
import { Cron, CronExpression, Interval } from "@nestjs/schedule";
import { subDays } from "date-fns";

@Injectable()
export class OutboxWorker {
  private readonly logger = new Logger(OutboxWorker.name);
  private running = false;

  constructor(
    private readonly prisma: PrismaService,
    private readonly messaging: MessagingService,
  ) {}

  @Interval(1000)
  async flush() {
    if (this.running) return;
    this.running = true;
    try {
      const rows = await this.prisma.outbox.findMany({
        where: { sentAt: null },
        orderBy: { createdAt: "asc" },
        take: 50,
      });

      for (const row of rows) {
        await this.messaging.publish(row.type, { eventId: row.id, ...(row.payload as object) });
        await this.prisma.outbox.update({
          where: { id: row.id },
          data: {
            sentAt: new Date(),
          }
        });
      }
    } catch (err) {
      this.logger.error("outbox flush failed", err);
    } finally {
      this.running = false;
    }
  }

  @Cron(CronExpression.EVERY_WEEK)
  async cleanup() {
    await this.prisma.outbox.deleteMany({
      where: {
        sentAt: {
          lt: subDays(new Date(), 7),
        }
      }
    });
  }
}
