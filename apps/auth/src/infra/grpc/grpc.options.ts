import { PROTO_PATHS } from "@lidproject/contracts";
import { GrpcOptions } from "@nestjs/microservices";

export const grpcPackages = ["auth.v1"];

export const grpcProtoPaths = [PROTO_PATHS.AUTH.V1];

export const grpcLoader: NonNullable<GrpcOptions["options"]["loader"]> = {
	longs: String,
	enums: String,
	keepCase: true,
	defaults: true,
	oneofs: true
};
