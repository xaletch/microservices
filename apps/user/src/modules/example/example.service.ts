import { Injectable } from "@nestjs/common";
import { ExampleRepo } from "./example.repo";
import { ExampleRequestInput, ExampleResponseInput } from "./dto";

@Injectable()
export class ExampleService {
  constructor (private readonly exampleRepo: ExampleRepo) {}

  getTest(dto: ExampleRequestInput): ExampleResponseInput {
    return this.exampleRepo.getTest(dto);
  }
}
