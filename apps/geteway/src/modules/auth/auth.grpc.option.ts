import { PROTO_PATHS } from "@lidproject/contracts";
import { GrpcOptions } from "@nestjs/microservices";

export const grpcOptions: Omit<NonNullable<GrpcOptions["options"]>, "url"> = {
	package: ["auth.v1"],
	protoPath: [PROTO_PATHS.AUTH.V1],
	loader: {
		longs: String,
		enums: String,
		keepCase: true,
		defaults: true,
		oneofs: true,
	}
};
