import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsPhoneNumber, IsString, MinLength } from "class-validator";

export class RegisterRequestDto {
  @ApiProperty({
    example: "Иван",
    required: true,
    description: "Имя"
  })
  @IsString()
  first_name: string;

  @ApiProperty({
    example: "Иванов",
    required: true,
    description: "Фамилия"
  })
  @IsString()
  last_name: string;

  @ApiProperty({
    example: "user@example.com",
    description: "Email",
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: "+79999999999",
    description: "Номер телефона",
  })
  @IsPhoneNumber()
  phone: string;

  @ApiProperty({
    example: "12345678",
    description: "Пароль",
  })
  @MinLength(8)
  password: string;
}
