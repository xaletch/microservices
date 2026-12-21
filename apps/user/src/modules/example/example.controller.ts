import { Controller } from "@nestjs/common";
import { GrpcMethod } from "@nestjs/microservices";
import { ExampleService } from "./example.service";
import type { ExampleRequest, ExampleResponse } from "@lidproject/contracts/gen/example/v1/example";

@Controller("example")
export class ExampleController {
	constructor(private readonly exampleService: ExampleService) {}

	@GrpcMethod("ExampleService", "getTest")
	getTest(data: ExampleRequest): ExampleResponse {
		return this.exampleService.getTest(data);
	}
}
