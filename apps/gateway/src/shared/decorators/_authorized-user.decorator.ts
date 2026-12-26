import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import { type Request } from "express";

export const AuthorizedUser = createParamDecorator((_: unknown, ctx: ExecutionContext) => {
	const req = ctx.switchToHttp().getRequest<Request>();

	if (!req.user) throw new Error("AuthorizedUserId requires AuthGuard");

	return req.user.id ?? null;
});
