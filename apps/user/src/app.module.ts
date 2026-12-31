import { RmqConsumerModule, RpcMetricsModule } from "@lidproject/common";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from "./infra/prisma/prisma.module";
import { UsersModule } from "./modules/users/users.module";

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		PrismaModule,
		RmqConsumerModule,
		RpcMetricsModule.register(),
		UsersModule
	]
})
export class AppModule {}
