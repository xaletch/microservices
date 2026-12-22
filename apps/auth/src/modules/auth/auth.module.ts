import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { AuthRepo } from "./auth.repo";
import { AuthService } from "./auth.service";
import { TokenService } from "./token.service";

@Module({
	controllers: [AuthController],
	providers: [AuthService, AuthRepo, TokenService]
})
export class AuthModule {}
