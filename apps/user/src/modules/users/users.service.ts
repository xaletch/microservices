import { AccountCreated } from "@lidproject/contracts";
import { Injectable } from "@nestjs/common";
import { PrismaService } from "@/infra";

@Injectable()
export class UsersService {
	constructor(private readonly prisma: PrismaService) {}

	async createIfNotExist(data: AccountCreated) {
		const user = await this.prisma.user.upsert({
			where: { id: data.id },
			update: {},
			create: { id: data.id, firstName: data.first_name, lastName: data.last_name }
		});

		return user;
	}
}
