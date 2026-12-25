import { Module } from "@nestjs/common";
import { StorageModule } from "@/infra/storage/storage.module";
import { UserRepo } from "./user.repo";
import { UsersGrpcController } from "./users-grpc.controller";
import { UsersRmqController } from "./users-rmq.controller";
import { UsersService } from "./users.service";

@Module({
	imports: [StorageModule],
	controllers: [UsersRmqController, UsersGrpcController],
	providers: [UsersService, UserRepo]
})
export class UsersModule {}
