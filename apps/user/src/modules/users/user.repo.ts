import { AccountCreated } from "@lidproject/contracts";
import { UserResponse, UserUpdateAvatarResponse } from "@lidproject/contracts/gen/user/v1/user";
import { Injectable } from "@nestjs/common";
import { PrismaService } from "@/infra";
import { Avatar } from "@/infra/prisma/generated/client";
import { StorageService } from "@/infra/storage/storage.service";
import { AvatarUpdateRequest } from "./dto";

@Injectable()
export class UserRepo {
	constructor(
		private readonly prisma: PrismaService,
		private readonly ss: StorageService
	) {}

	private async getAvatarUrls(avatar: Avatar) {
		if (avatar.status === "PENDING") {
			const url = await this.ss.getTemporaryUrl(avatar.originalKey);
			return { thumb: url, sm: url, md: url, lg: url };
		}

		const url = (s: string) => this.ss.getPublicAvatarUrl(`${avatar.id}/${s}.webp`);
		return { thumb: url("thumb"), sm: url("sm"), md: url("md"), lg: url("lg") };
	}

	async createIfNotExist(data: AccountCreated): Promise<void> {
		await this.prisma.user.upsert({
			where: { id: data.id },
			update: {},
			create: { id: data.id, firstName: data.first_name, lastName: data.last_name }
		});
	}

	async getMe(id: string): Promise<UserResponse | null> {
		const user = await this.prisma.user.findUnique({
			where: { id },
			select: { id: true, firstName: true, lastName: true, avatar: true }
		});

		if (!user) return null;

		return {
			id: user.id,
			first_name: user.firstName,
			last_name: user.lastName || undefined,
			avatar: user.avatar ? await this.getAvatarUrls(user.avatar) : undefined
		};
	}

	async isUserExist(userId: string): Promise<boolean> {
		const user = await this.prisma.user.findUnique({
			where: { id: userId },
			select: { id: true }
		});

		return user !== null;
	}

	async setAvatarPending(data: AvatarUpdateRequest): Promise<UserUpdateAvatarResponse> {
		const avatar = await this.prisma.avatar.upsert({
			where: { userId: data.user_id },
			update: {
				id: data.avatar_id,
				originalKey: data.original_key,
				status: "PENDING"
			},
			create: {
				id: data.avatar_id,
				originalKey: data.original_key,
				userId: data.user_id,
				status: "PENDING"
			}
		});

		const url = await this.ss.getTemporaryUrl(avatar.originalKey);
		return { avatar: { thumb: url, sm: url, md: url, lg: url } };
	}

	async setAvatarReady(avatarId: string): Promise<number> {
		const { count } = await this.prisma.avatar.updateMany({
			where: { id: avatarId },
			data: { status: "READY" }
		});

		return count;
	}
}
