import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { RmqContext } from "@nestjs/microservices";
import { tap } from "rxjs";
import { RmqService } from "@/infra/rmq/rmq.service";

@Injectable()
export class AckInterceptor implements NestInterceptor {
	constructor(private readonly rmq: RmqService) {}

	intercept(ctx: ExecutionContext, next: CallHandler) {
		const rmqCtx = ctx.switchToRpc().getContext<RmqContext>();

		return next.handle().pipe(
			tap({
				complete: () => this.rmq.ack(rmqCtx),
				error: () => this.rmq.nack(rmqCtx, false)
			})
		);
	}
}
