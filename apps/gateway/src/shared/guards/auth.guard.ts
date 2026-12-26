import {
	type CanActivate,
	type ExecutionContext,
	HttpException,
	HttpStatus,
	Injectable
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { type Request } from "express";
import { verifyToken } from "../utils";

@Injectable()
export class AuthGuard implements CanActivate {
	constructor(private readonly js: JwtService) {}

	async canActivate(ctx: ExecutionContext) {
		const req = ctx.switchToHttp().getRequest<Request>();

		const token = this.getToken(req);

		if (!token)
			throw new HttpException(
				{
					status: HttpStatus.UNAUTHORIZED,
					message: "Сессия истекла"
				},
				HttpStatus.UNAUTHORIZED
			);

		try {
			const userId = await verifyToken(this.js, token);
			req.user = { id: userId };
		} catch {
			throw new HttpException(
				{
					status: HttpStatus.UNAUTHORIZED,
					message: "Сессия истекла"
				},
				HttpStatus.UNAUTHORIZED
			);
		}

		return true;
	}

	private getToken(req: Request): string {
		const [type, token] = req.headers.authorization?.split(" ") ?? [];

		if (type !== "Bearer" || !token)
			throw new HttpException(
				{
					status: HttpStatus.UNAUTHORIZED,
					message: "Сессия истекла"
				},
				HttpStatus.UNAUTHORIZED
			);

		return token;
	}
}
