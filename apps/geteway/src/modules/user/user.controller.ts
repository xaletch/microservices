import { Controller, Get, HttpCode, HttpStatus } from "@nestjs/common";
import { ApiOperation } from "@nestjs/swagger";
import { AuthorizedUser, Protected } from "@/shared/decorators";
import { AuthClientGrpc } from "../auth/auth.grpc";
import { UserClientGrpc } from "./user.grpc";

@Controller()
export class UserController {
	constructor(
		private readonly authClient: AuthClientGrpc,
		private readonly userClient: UserClientGrpc
	) {}

	@ApiOperation({ summary: "Информаци об аккаунте" })
	@Protected()
	@Get("me")
	@HttpCode(HttpStatus.OK)
	async me(@AuthorizedUser() accountId: string) {
		const [account, user] = await Promise.allSettled([
			this.authClient.call("info", { accountId }),
			this.userClient.call("me", { id: accountId })
		]);

    return {
      me: {
        account: account.status === "fulfilled" ? account.value : null,
        user: user.status === "fulfilled" ? user.value : null,
      }
    };
	}
}
