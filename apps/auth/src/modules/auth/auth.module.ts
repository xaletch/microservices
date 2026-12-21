import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { AuthRepo } from "./auth.repo";
import { TokenService } from "./token.service";

@Module({
	controllers: [AuthController],
	providers: [AuthService, AuthRepo, TokenService],
})
export class AuthModule {}
