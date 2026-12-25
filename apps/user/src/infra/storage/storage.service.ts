import { GetObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class StorageService {
	private client: S3Client;
	private bucketName: string;
	private publicUrl: string;
	private readonly avatarsBucket: string = "user-avatars";

	constructor(private readonly cs: ConfigService) {
		this.bucketName = this.cs.getOrThrow<string>("UPLOADS_BUCKET");
		this.publicUrl = this.cs.getOrThrow<string>("S3_PUBLIC_URL");

		this.client = new S3Client({
			region: this.cs.getOrThrow<string>("S3_REGION"),
			endpoint: this.cs.getOrThrow<string>("S3_ENDPOINT"),
			credentials: {
				accessKeyId: this.cs.getOrThrow<string>("S3_ACCESS_KEY"),
				secretAccessKey: this.cs.getOrThrow<string>("S3_SECRET_KEY")
			},
			forcePathStyle: cs.get("S3_FORCE_PATH_STYLE") === "true"
		});
	}

	getTemporaryUrl(key: string): Promise<string> {
		return getSignedUrl(this.client, new GetObjectCommand({ Bucket: this.bucketName, Key: key }), {
			expiresIn: 600
		});
	}

	getPublicAvatarUrl(key: string): string {
		return `${this.publicUrl}/${this.avatarsBucket}/${key}`;
	}
}
