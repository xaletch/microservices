import { DeleteObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class StorageService {
	private readonly logger = new Logger(StorageService.name);

	private client: S3Client;
	private bucketName: string;

	constructor(private readonly cs: ConfigService) {
		this.bucketName = this.cs.getOrThrow<string>("UPLOADS_BUCKET");
		const region = this.cs.getOrThrow<string>("S3_REGION");

		if (!region) {
			this.logger.error("S3_REGION not found in environment variables");
			throw new Error("S3_REGION not found in environment variables");
		}

		this.client = new S3Client({
			region,
			endpoint: this.cs.getOrThrow<string>("S3_ENDPOINT"),
			credentials: {
				accessKeyId: this.cs.getOrThrow<string>("S3_ACCESS_KEY"),
				secretAccessKey: this.cs.getOrThrow<string>("S3_SECRET_KEY")
			},
			forcePathStyle: cs.get("S3_FORCE_PATH_STYLE") === "true"
		});
	}

	async upload(key: string, body: Buffer, ct: string) {
		await this.client.send(
			new PutObjectCommand({
				Bucket: this.bucketName,
				Key: key,
				Body: body,
				ContentType: ct
			})
		);
	}

	async delete(key: string) {
		await this.client.send(new DeleteObjectCommand({ Bucket: this.bucketName, Key: key }));
	}
}
