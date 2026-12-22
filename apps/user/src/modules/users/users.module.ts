import { Module } from "@nestjs/common";
import { UserRepo } from "./user.repo";
import { UsersGrpcController } from "./users-grpc.controller";
import { UsersController } from "./users.controller";
import { UsersService } from "./users.service";

@Module({
	controllers: [UsersController, UsersGrpcController],
	providers: [UsersService, UserRepo]
})
export class UsersModule {}
