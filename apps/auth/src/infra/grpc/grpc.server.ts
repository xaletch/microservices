import { GRPC_LOADER } from "@lidproject/contracts";
import { type INestApplication } from "@nestjs/common";
import { type ConfigService } from "@nestjs/config";
import { MicroserviceOptions, Transport } from "@nestjs/microservices";
import { grpcPackages, grpcProtoPaths } from "./grpc.options";

export function createGrpcServer(app: INestApplication, config: ConfigService) {
	const url = config.getOrThrow<string>("AUTH_GRPC_URL");

	app.connectMicroservice<MicroserviceOptions>({
		transport: Transport.GRPC,
		options: {
			package: grpcPackages,
			protoPath: grpcProtoPaths,
			url: url,
			loader: GRPC_LOADER
		},
	}, { inheritAppConfig: true });
}
