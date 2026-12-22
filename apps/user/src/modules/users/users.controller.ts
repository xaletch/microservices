import { AccountCreated } from "@lidproject/contracts";
import { Controller, UseInterceptors } from "@nestjs/common";
import { EventPattern, Payload } from "@nestjs/microservices";
import { AckInterceptor } from "@/infra/rmq/interceptors";
import { UsersService } from "./users.service";

@UseInterceptors(AckInterceptor)
@Controller()
export class UsersController {
	constructor(private readonly usersService: UsersService) {}

	@EventPattern("account.created")
	async onAccountCreated(@Payload() data: AccountCreated) {
		await this.usersService.createIfNotExist(data);
	}
}
