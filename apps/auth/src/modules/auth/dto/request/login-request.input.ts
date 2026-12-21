import { IsString, IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class LoginRequestInput {
  @IsString()
  @IsEmail()
  @IsNotEmpty({ message: "Обязательное поле" })
  email: string;

  @IsString()
  @MinLength(8, { message: "Пароль должен быть не меньше 8 символов" })
  @IsNotEmpty({ message: "Обязательное поле" })
  password: string;
}
