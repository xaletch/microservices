import { Module } from "@nestjs/common";
import { ExampleController } from "./example.controller";
import { ExampleService } from "./example.service";
import { ExampleRepo } from "./example.repo";

@Module({
	controllers: [ExampleController],
	providers: [ExampleService, ExampleRepo],
})
export class ExampleModule {}
