import { InjectRmqClient } from "@lidproject/common";
import { Injectable } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";
import { lastValueFrom } from "rxjs";
import { RMQ_EXCHANGE } from "./constants";

@Injectable()
export class MessagingService {
	constructor(@InjectRmqClient(RMQ_EXCHANGE) private readonly client: ClientProxy) {}

	publish(type: string, payload: object) {
		return lastValueFrom(this.client.emit(type, payload));
	}
}
