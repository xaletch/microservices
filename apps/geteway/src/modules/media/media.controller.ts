import {
	Controller,
	HttpCode,
	HttpStatus,
	Post,
	UploadedFile,
	UseInterceptors
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiOperation } from "@nestjs/swagger";
import { randomUUID } from "crypto";
import { StorageService } from "@/infra/storage/storage.service";
import { AuthorizedUser, Protected } from "@/shared/decorators";
import { IMAGE_EXT, ImageValidationPipe } from "@/shared/pipes";
import { UserClientGrpc } from "../user/user.grpc";
import { MediaService } from "./media.service";

@Controller("media")
export class MediaController {
	private readonly UPLOAD_BUCKET: string;

	constructor(
		private readonly cs: ConfigService,
		private readonly ms: MediaService,
		private readonly ss: StorageService,
		private readonly ucg: UserClientGrpc
	) {
		this.UPLOAD_BUCKET = this.cs.getOrThrow<string>("UPLOADS_BUCKET");
	}

	@ApiOperation({ summary: "Загрузить фото профиля" })
	@Protected()
	@Post()
	@HttpCode(HttpStatus.OK)
	@UseInterceptors(FileInterceptor("file"))
	async upload(
		@AuthorizedUser() userId: string,
		@UploadedFile(ImageValidationPipe) file: Express.Multer.File
	) {
		const avatarId = randomUUID().replaceAll("-", "");
		const key = `${avatarId}.${IMAGE_EXT[file.mimetype]}`;

		await this.ss.upload(key, file.buffer, file.mimetype);

		try {
			await this.ucg.call("updateAvatar", {
				user_id: userId,
				avatar_id: avatarId,
				original_key: key
			});
			await this.ms.upload("media.uploaded", {
				userId,
				avatarId: avatarId,
				bucket: this.UPLOAD_BUCKET,
				key
			});
		} catch (err) {
			await this.ss.delete(key);
			throw err;
		}

		return { success: true };
	}
}
