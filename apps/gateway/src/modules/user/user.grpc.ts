import { InjectGrpcClient } from "@lidproject/common";
import { UserServiceClient } from "@lidproject/contracts/gen/user/v1/user";
import { Injectable } from "@nestjs/common";
import { ClientGrpc } from "@nestjs/microservices";
import { AbstractGrpcClient } from "@/shared/grpc";

@Injectable()
export class UserClientGrpc extends AbstractGrpcClient<UserServiceClient> {
	constructor(@InjectGrpcClient("USER_PACKAGE") client: ClientGrpc) {
		super(client, "UserService");
	}
}
