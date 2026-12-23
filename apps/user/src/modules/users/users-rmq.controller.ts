import { RmqEvent } from "@lidproject/common";
import { AccountCreated } from "@lidproject/contracts";
import { Controller } from "@nestjs/common";
import { Payload } from "@nestjs/microservices";
import { UsersService } from "./users.service";

@Controller()
export class UsersRmqController {
	constructor(private readonly usersService: UsersService) {}

	@RmqEvent("account.created")
	onAccountCreated(@Payload() data: AccountCreated): Promise<void> {
		return this.usersService.create(data);
	}
}
