import { IsString, IsEmail, IsNotEmpty, IsPhoneNumber, MinLength } from "class-validator";

export class RegisterRequestInput {
  @IsString()
  @IsNotEmpty({ message: "Обязательное поле" })
  first_name: string;

  @IsString()
  @IsNotEmpty({ message: "Обязательное поле" })
  last_name: string;

  @IsString()
  @IsEmail()
  @IsNotEmpty({ message: "Обязательное поле" })
  email: string;

  @IsPhoneNumber()
  @IsNotEmpty({ message: "Обязательное поле" })
  phone: string;

  @IsString()
  @MinLength(8, { message: "Пароль должен быть не меньше 8 символов" })
  @IsNotEmpty({ message: "Обязательное поле" })
  password: string;
}
