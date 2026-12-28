import { InjectRmqClient } from "@lidproject/common";
import { Injectable } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { Counter } from "@prometheus-io/client";
import { InjectMetric } from "@willsoto/nestjs-prometheus";
import { lastValueFrom } from "rxjs";

@Injectable()
export class MediaService {
	constructor(
		@InjectRmqClient("media.process") private readonly client: ClientProxy,
		@InjectMetric("rmq_published_total") private readonly published: Counter<string>
	) {}

	async upload(type: string, payload: object) {
		try {
			await lastValueFrom(this.client.emit(type, payload));
			this.published.inc({ pattern: type, result: "ok" });
		} catch (err) {
			this.published.inc({ pattern: type, result: "error" });
			throw err;
		}
	}
}
