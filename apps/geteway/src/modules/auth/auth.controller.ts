import {
	Body,
	Controller,
	Get,
	HttpCode,
	HttpException,
	HttpStatus,
	Post,
	Req,
	Res
} from "@nestjs/common";
import { ApiBody, ApiOperation, ApiResponse } from "@nestjs/swagger";
import { Request, Response } from "express";
import { AuthClientGrpc } from "./auth.grpc";
import { AuthResponseDto, LoginRequestDto, RegisterRequestDto } from "./dto";

@Controller("auth")
export class AuthController {
	constructor(private readonly client: AuthClientGrpc) {}

	@ApiBody({ type: RegisterRequestDto })
	@ApiOperation({ summary: "Регистрация" })
	@ApiResponse({
		status: HttpStatus.CREATED,
		description: "success",
		type: AuthResponseDto
	})
	@Post("register")
	@HttpCode(HttpStatus.CREATED)
	async register(@Body() dto: RegisterRequestDto, @Res({ passthrough: true }) res: Response) {
		const { access_token, refresh_token } = await this.client.call("register", dto);

		res.cookie("refresh_token", refresh_token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			path: "/auth",
			maxAge: 30 * 24 * 60 * 60 * 1000
		});

		return { access_token };
	}

	@ApiBody({ type: LoginRequestDto })
	@ApiOperation({ summary: "Авторизация" })
	@ApiResponse({
		status: HttpStatus.OK,
		description: "success",
		type: AuthResponseDto
	})
	@Post("login")
	@HttpCode(HttpStatus.OK)
	async login(@Body() dto: LoginRequestDto, @Res({ passthrough: true }) res: Response) {
		const { access_token, refresh_token } = await this.client.call("login", dto);

		res.cookie("refresh_token", refresh_token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			path: "/auth",
			maxAge: 30 * 24 * 60 * 60 * 1000
		});

		return { access_token };
	}

	@ApiOperation({ summary: "Ревреш авторизация" })
	@ApiResponse({
		status: HttpStatus.OK,
		description: "success",
		type: AuthResponseDto
	})
	@Post("refresh")
	@HttpCode(HttpStatus.OK)
	async refresh(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
		const token = req.cookies.refresh_token as string | undefined;

		if (!token)
			throw new HttpException(
				{
					status: HttpStatus.UNAUTHORIZED,
					message: "Сессия истекла"
				},
				HttpStatus.UNAUTHORIZED
			);

		const { access_token, refresh_token } = await this.client.call("refresh", {
			refresh_token: token
		});
		res.cookie("refresh_token", refresh_token, {
			httpOnly: true,
			secure: process.env.NODE_ENV === "production",
			sameSite: "lax",
			path: "/auth",
			maxAge: 30 * 24 * 60 * 60 * 1000
		});

		return { access_token };
	}

	@ApiOperation({ summary: "Выйти из аккаунта" })
	@Get("logout")
	@HttpCode(HttpStatus.OK)
	async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
		const token = req.cookies?.refresh_token as string | undefined;

		res.clearCookie("refresh_token", { path: "/auth" });
		if (token) await this.client.call("logout", { refresh_token: token });

		return { success: true };
	}
}
