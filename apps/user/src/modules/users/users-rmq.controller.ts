import { AccountCreated } from "@lidproject/contracts";
import { Controller, UseInterceptors } from "@nestjs/common";
import { EventPattern, Payload } from "@nestjs/microservices";
import { AckInterceptor } from "@/infra/rmq/interceptors";
import { UsersService } from "./users.service";

@UseInterceptors(AckInterceptor)
@Controller()
export class UsersRmqController {
	constructor(private readonly usersService: UsersService) {}

	@EventPattern("account.created")
	onAccountCreated(@Payload() data: AccountCreated): Promise<void> {
		return this.usersService.create(data);
	}
}
