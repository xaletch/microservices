import { GrpcModule } from "@lidproject/common";
import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { UserController } from "./user.controller";
import { UserClientGrpc } from "./user.grpc";

@Module({
	imports: [GrpcModule.register(["USER_PACKAGE"]), AuthModule],
	controllers: [UserController],
	providers: [UserClientGrpc],
	exports: [UserClientGrpc]
})
export class UserModule {}
