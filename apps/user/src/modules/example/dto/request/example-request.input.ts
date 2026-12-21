import { IsNumber, IsNotEmpty } from "class-validator";

export class ExampleRequestInput {
  @IsNumber()
  @IsNotEmpty({ message: "Обязательное поле" })
  a: number;

  @IsNumber()
  @IsNotEmpty({ message: "Обязательное поле" })
  b: number;
}
