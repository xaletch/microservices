import { GrpcModule } from "@lidproject/common";
import { Module } from "@nestjs/common";
import { AuthController } from "./auth.controller";
import { AuthClientGrpc } from "./auth.grpc";

@Module({
	imports: [GrpcModule.register(["AUTH_PACKAGE"])],
	controllers: [AuthController],
	providers: [AuthClientGrpc],
	exports: [AuthClientGrpc]
})
export class AuthModule {}
