import { RmqEvent } from "@lidproject/common";
import { AccountCreated } from "@lidproject/contracts";
import { Controller } from "@nestjs/common";
import { Payload } from "@nestjs/microservices";
import { UsersService } from "./users.service";
import { AUTH_CONSUMER } from "@/shared/constants";

@Controller()
export class UsersRmqController {
	constructor(private readonly usersService: UsersService) {}

	@RmqEvent("account.created", AUTH_CONSUMER)
	onAccountCreated(@Payload() data: AccountCreated): Promise<void> {
		return this.usersService.create(data);
	}
}
