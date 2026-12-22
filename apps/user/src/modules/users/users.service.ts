import { RpcStatus } from "@lidproject/common";
import { AccountCreated } from "@lidproject/contracts";
import { UserMeResponse } from "@lidproject/contracts/gen/user/v1/user";
import { Injectable } from "@nestjs/common";
import { RpcException } from "@nestjs/microservices";
import { UserRepo } from "./user.repo";

@Injectable()
export class UsersService {
	constructor(private readonly userRepo: UserRepo) {}

	async create(data: AccountCreated): Promise<void> {
		await this.userRepo.createIfNotExist(data);
		return undefined;
	}

	async me(id: string): Promise<UserMeResponse> {
		const user = await this.userRepo.getMe(id);

		if (!user)
			throw new RpcException({
				code: RpcStatus.NOT_FOUND,
				message: "Аккаунт не найден или был удален"
			});

		return user;
	}
}
