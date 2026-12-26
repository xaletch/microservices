import { CorsOptions } from "@nestjs/common/interfaces/external/cors-options.interface";
import { ConfigService } from "@nestjs/config";

export function getCorsConfig(cs: ConfigService): CorsOptions {
	return {
		origin: cs.getOrThrow<string>("ALLOWED_ORIGINS").split(","),
		credentials: true,
		methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"]
	};
}
