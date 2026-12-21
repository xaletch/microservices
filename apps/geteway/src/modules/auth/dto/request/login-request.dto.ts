import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class LoginRequestDto {
  @ApiProperty({
    example: "user@example.com",
    description: "Email",
  })
  @IsString()
  @IsEmail()
  @IsNotEmpty({ message: "Обязательное поле" })
  email: string;

  @ApiProperty({
    example: "12345678",
    description: "Пароль",
  })
  @IsString()
  @MinLength(8, { message: "Пароль должен быть не меньше 8 символов" })
  @IsNotEmpty({ message: "Обязательное поле" })
  password: string;
}
