import { JwtService } from "@nestjs/jwt";

export async function verifyToken(js: JwtService, token: string) {
	const payload = await js.verifyAsync<{ sub: string }>(token);
	return payload.sub;
}
