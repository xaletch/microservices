import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class AuthResponseDto {
  @ApiProperty({
    example: "access_token",
    description: "Токен авторизации",
  })
  @IsString()
  access_token: string;
}
