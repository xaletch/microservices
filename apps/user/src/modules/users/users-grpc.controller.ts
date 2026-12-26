import type {
	UserMeRequest,
	UserResponse,
	UserUpdateAvatarRequest,
	UserUpdateAvatarResponse
} from "@lidproject/contracts/gen/user/v1/user";
import { Controller } from "@nestjs/common";
import { GrpcMethod } from "@nestjs/microservices";
import { UsersService } from "./users.service";

@Controller()
export class UsersGrpcController {
	constructor(private readonly usersService: UsersService) {}

	@GrpcMethod("UserService", "Me")
	me(data: UserMeRequest): Promise<UserResponse> {
		return this.usersService.me(data.id);
	}

	@GrpcMethod("UserService", "UpdateAvatar")
	updateAvatar(data: UserUpdateAvatarRequest): Promise<UserUpdateAvatarResponse> {
		return this.usersService.setAvatarPending(data);
	}
}
