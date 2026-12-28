import { Global, Module } from "@nestjs/common";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { makeHistogramProvider, PrometheusModule } from "@willsoto/nestjs-prometheus";
import { GrpcMetricsInterceptor } from "./grpc-metrics.interceptor";

@Global()
@Module({
	imports: [
		PrometheusModule.register({
			path: "/metrics",
			defaultMetrics: {
				enabled: true
			}
		})
	],
	providers: [
		makeHistogramProvider({
			name: "grpc_server_duration_seconds",
			help: "Incoming gRPC call duration",
			labelNames: ["service", "method", "code"],
			buckets: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5]
		}),
		GrpcMetricsInterceptor,
		{
			provide: APP_INTERCEPTOR,
			useClass: GrpcMetricsInterceptor
		}
	]
})
export class MetricsModule {}
