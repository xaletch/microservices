import { AccountCreated } from "@lidproject/contracts";
import { UserMeResponse } from "@lidproject/contracts/gen/user/v1/user";
import { Injectable } from "@nestjs/common";
import { PrismaService } from "@/infra";

@Injectable()
export class UserRepo {
	constructor(private readonly prisma: PrismaService) {}

	async createIfNotExist(data: AccountCreated): Promise<void> {
		await this.prisma.user.upsert({
			where: { id: data.id },
			update: {},
			create: { id: data.id, firstName: data.first_name, lastName: data.last_name }
		});
	}

	async getMe(id: string): Promise<UserMeResponse | null> {
		const user = await this.prisma.user.findUnique({
			where: { id },
			select: { id: true, firstName: true, lastName: true, avatar: true }
		});

		if (!user) return null;

		return {
			id: user.id,
			first_name: user.firstName,
			last_name: user.lastName || undefined,
			avatar: user.avatar || undefined
		};
	}
}
