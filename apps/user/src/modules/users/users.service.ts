import { RpcStatus } from "@lidproject/common";
import { AccountCreated } from "@lidproject/contracts";
import {
	UserResponse,
	UserUpdateAvatarRequest,
	UserUpdateAvatarResponse
} from "@lidproject/contracts/gen/user/v1/user";
import { Injectable, Logger } from "@nestjs/common";
import { RpcException } from "@nestjs/microservices";
import { AvatarUpdateRequest } from "./dto";
import { UserRepo } from "./user.repo";

@Injectable()
export class UsersService {
	private readonly logger = new Logger(UsersService.name);

	constructor(private readonly userRepo: UserRepo) {}

	async create(data: AccountCreated): Promise<void> {
		await this.userRepo.createIfNotExist(data);
		return undefined;
	}

	async me(id: string): Promise<UserResponse> {
		const user = await this.userRepo.getMe(id);

		if (!user)
			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				message: "Аккаунт не найден или был удален"
			});

		return user;
	}

	async setAvatarPending(data: UserUpdateAvatarRequest): Promise<UserUpdateAvatarResponse> {
		const isExists = await this.userRepo.isUserExist(data.user_id);

		if (!isExists)
			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				message: "Аккаунт не найден или был удален"
			});

		return await this.userRepo.setAvatarPending(data);
	}

	async setAvatarReady(data: AvatarUpdateRequest): Promise<void> {
		const count = await this.userRepo.setAvatarReady(data.avatar_id);
		if (!count) this.logger.warn(`AVATAR ${data.avatar_id} уже изменен`);
	}
}
