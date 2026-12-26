import { InjectGrpcClient } from "@lidproject/common";
import { AuthServiceClient } from "@lidproject/contracts/gen/auth/v1/auth";
import { Injectable } from "@nestjs/common";
import { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "@/shared/grpc";

@Injectable()
export class AuthClientGrpc extends AbstractGrpcClient<AuthServiceClient> {
	constructor(@InjectGrpcClient("AUTH_PACKAGE") client: ClientGrpc) {
		super(client, "AuthService");
	}
}
