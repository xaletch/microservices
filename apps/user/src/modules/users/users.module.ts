import { Module } from "@nestjs/common";
import { UserRepo } from "./user.repo";
import { UsersGrpcController } from "./users-grpc.controller";
import { UsersRmqController } from "./users-rmq.controller";
import { UsersService } from "./users.service";

@Module({
	controllers: [UsersRmqController, UsersGrpcController],
	providers: [UsersService, UserRepo]
})
export class UsersModule {}
