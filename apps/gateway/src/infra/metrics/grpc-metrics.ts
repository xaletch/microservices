import { InterceptingCall, type Interceptor } from "@grpc/grpc-js";
import type { Histogram } from "@prometheus-io/client";

export const grpcMetrics =
	(histogram: Histogram<string>): Interceptor =>
	(options, nextCall) => {
		const end = histogram.startTimer({ method: options.method_definition.path });

		return new InterceptingCall(nextCall(options), {
			start(metadata, _listener, next) {
				next(metadata, {
					onReceiveStatus(result, done) {
						end({ code: result.code });
						done(result);
					}
				});
			}
		});
	};
