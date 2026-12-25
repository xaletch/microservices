import { RmqConsumerModule } from "@lidproject/common";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from "./infra/prisma/prisma.module";
import { UsersModule } from "./modules/users/users.module";
import { MediaModule } from './modules/media/media.module';

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		PrismaModule,
		RmqConsumerModule,
		UsersModule,
		MediaModule,
	]
})
export class AppModule {}
