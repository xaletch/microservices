import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class RefreshRequestDto {
  @ApiProperty({
    example: "access_token",
    description: "Токен авторизации",
  })
  @IsString()
  old_token: string;

  @ApiProperty({
    example: "refresh_token",
    description: "Refresh токен",
  })
  @IsString()
  refresh_token: string;
}
