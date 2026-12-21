import { IsString } from "class-validator";

export class RefreshRequestInput {
  @IsString()
  refresh_token: string;
}
