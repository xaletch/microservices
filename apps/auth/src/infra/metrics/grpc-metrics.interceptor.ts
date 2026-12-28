import { GrpcHttpStatus } from "@lidproject/common";
import { CallHandler, ExecutionContext, Injectable, type NestInterceptor } from "@nestjs/common";
import { RpcException } from "@nestjs/microservices";
import { type Histogram } from "@prometheus-io/client";
import { InjectMetric } from "@willsoto/nestjs-prometheus";
import { Observable, tap } from "rxjs";

@Injectable()
export class GrpcMetricsInterceptor implements NestInterceptor {
	private readonly SERVICE_NAME: string;
	constructor(
		@InjectMetric("grpc_server_duration_seconds")
		private readonly histogram: Histogram<string>
	) {
		this.SERVICE_NAME = "auth";
	}

	intercept(ctx: ExecutionContext, next: CallHandler<any>): Observable<any> {
		const handler = ctx.getHandler().name;

		const endTimer = this.histogram.startTimer({
			service: this.SERVICE_NAME,
			method: handler
		});

		return next.handle().pipe(
			tap({
				complete: () => endTimer({ code: GrpcHttpStatus.OK }),
				error: (e: unknown) => {
					const error = e instanceof RpcException ? (e.getError() as { code?: number }) : undefined;
					endTimer({ code: error?.code ?? GrpcHttpStatus.UNKNOWN });
				}
			})
		);
	}
}
