import { Global, Module } from "@nestjs/common";
import { AckInterceptor } from "./interceptors";
import { RmqService } from "./rmq.service";

@Global()
@Module({
	providers: [RmqService, AckInterceptor],
	exports: [RmqService]
})
export class RmqModule {}
