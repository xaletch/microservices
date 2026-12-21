import { IsString } from "class-validator";

export class AuthResponseInput {
  @IsString()
  access_token: string;

  @IsString()
  refresh_token: string;
}
