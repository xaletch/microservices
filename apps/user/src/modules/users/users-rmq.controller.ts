import { RmqEvent } from "@lidproject/common";
import { AccountCreated } from "@lidproject/contracts";
import { Controller } from "@nestjs/common";
import { Payload } from "@nestjs/microservices";
import { AUTH_CONSUMER, MEDIA_CONSUMER } from "@/shared/constants";
import { AvatarUpdateRequest } from "./dto";
import { UsersService } from "./users.service";

@Controller()
export class UsersRmqController {
	constructor(private readonly usersService: UsersService) {}

	@RmqEvent("account.created", AUTH_CONSUMER)
	onAccountCreated(@Payload() data: AccountCreated): Promise<void> {
		return this.usersService.create(data);
	}

	@RmqEvent("media.processed", MEDIA_CONSUMER)
	onMediaProcessed(@Payload() data: AvatarUpdateRequest): Promise<void> {
		return this.usersService.setAvatarReady(data);
	}
}
