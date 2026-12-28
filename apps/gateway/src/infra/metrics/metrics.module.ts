import { Global, MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { Histogram } from "@prometheus-io/client";
import {
	getToken,
	makeCounterProvider,
	makeGaugeProvider,
	makeHistogramProvider,
	PrometheusModule
} from "@willsoto/nestjs-prometheus";
import { MetricsController } from "./metrics.controller";
import { MetricsMiddleware } from "./metrics.middleware";
import { grpcMetrics } from "./grpc-metrics";
import { GRPC_INTERCEPTORS } from "@lidproject/common";

const metrics = [
	makeHistogramProvider({
		name: "http_request_duration_seconds",
		help: "HTTP request duration in seconds",
		labelNames: ["method", "route", "status"],
		buckets: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5]
	}),
	makeGaugeProvider({
		name: "http_requests_in_flight",
		help: "HTTP requests in progress"
	}),
	makeHistogramProvider({
		name: "grpc_client_duration_seconds",
		help: "Outgoing gRPC call duration",
		labelNames: ["method", "code"],
		buckets: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5]
	}),
	makeCounterProvider({
		name: "rmq_published_total",
		help: "Messages published to RabbitMQ",
		labelNames: ["pattern", "result"]
	})
];

@Global()
@Module({
	imports: [
		PrometheusModule.register({
			path: "/metrics",
			controller: MetricsController,
			defaultMetrics: {
				enabled: true
			}
		})
	],
	providers: [
		...metrics,
		{
			provide: GRPC_INTERCEPTORS,
			inject: [getToken("grpc_client_duration_seconds")],
			useFactory: (h: Histogram<string>) => [grpcMetrics(h)]
		}
	],
	exports: [...metrics, GRPC_INTERCEPTORS],
})
export class MetricsModule implements NestModule {
	configure(consumer: MiddlewareConsumer) {
		consumer.apply(MetricsMiddleware).forRoutes("{*path}");
	}
}
