import { Global, Module } from "@nestjs/common";
import { RmqService } from "./rmq.service";
import { AckInterceptor } from "./interceptors";

@Global()
@Module({
  providers: [RmqService, AckInterceptor],
  exports: [RmqService],
})
export class RmqModule {}
