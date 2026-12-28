import { Injectable, type NestMiddleware } from "@nestjs/common";
import { Gauge, type Histogram } from "@prometheus-io/client";
import { InjectMetric } from "@willsoto/nestjs-prometheus";
import type { Request, Response, NextFunction } from "express";

@Injectable()
export class MetricsMiddleware implements NestMiddleware {
	constructor(
		@InjectMetric("http_request_duration_seconds")
		private readonly histogram: Histogram<string>,
		@InjectMetric("http_requests_in_flight")
		private readonly inFlight: Gauge<string>
	) {}

	use(req: Request, res: Response, next: NextFunction) {
		if (req.originalUrl.startsWith("/metrics")) return next();
		const endTimer = this.histogram.startTimer();
		this.inFlight.inc();

		res.on("finish", () => {
			this.inFlight.dec();

			endTimer({
				method: req.method,
				route: (req.route as { path: string } | undefined)?.path ?? "unknown",
				status: res.statusCode
			});
		});

		next();
	}
}
