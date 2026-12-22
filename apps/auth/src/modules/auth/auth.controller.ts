import type {
	RegisterRequest,
	AuthResponse,
	RefreshRequest,
	LoginRequest,
	LogoutRequest,
	LogoutResponse,
	InfoRequest,
	InfoResponse
} from "@lidproject/contracts/gen/auth/v1/auth";
import { Controller } from "@nestjs/common";
import { GrpcMethod } from "@nestjs/microservices";
import { AuthService } from "./auth.service";

@Controller("auth")
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@GrpcMethod("AuthService", "Register")
	register(data: RegisterRequest): Promise<AuthResponse> {
		return this.authService.register(data);
	}

	@GrpcMethod("AuthService", "Login")
	login(data: LoginRequest): Promise<AuthResponse> {
		return this.authService.login(data);
	}

	@GrpcMethod("AuthService", "Refresh")
	refresh(data: RefreshRequest): Promise<AuthResponse> {
		return this.authService.refresh(data);
	}

	@GrpcMethod("AuthService", "Logout")
	logout(data: LogoutRequest): Promise<LogoutResponse> {
		return this.authService.logout(data);
	}

	@GrpcMethod("AuthService", "Info")
	account(data: InfoRequest): Promise<InfoResponse> {
		return this.authService.account(data.accountId);
	}
}
