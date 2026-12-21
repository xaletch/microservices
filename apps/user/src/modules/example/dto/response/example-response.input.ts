import { IsNumber } from "class-validator";

export class ExampleResponseInput {
  @IsNumber()
  result: number;
}
