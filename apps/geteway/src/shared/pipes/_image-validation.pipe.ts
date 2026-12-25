import { FileTypeValidator, MaxFileSizeValidator, ParseFilePipe } from "@nestjs/common";

export const MAX_SIZE = 10 * 1024 * 1024;

export const IMAGE_EXT: Record<string, string> = {
	"image/jpeg": "jpg",
	"image/png": "png",
	"image/webp": "webp",
	"image/heic": "heic",
	"image/heif": "heif",
	"image/avif": "avif"
};

export const ImageValidationPipe = new ParseFilePipe({
	validators: [
		new MaxFileSizeValidator({ maxSize: MAX_SIZE }),
		new FileTypeValidator({ fileType: /^image\/(jpeg|png|webp|avif|heic|heif)$/ })
	]
});
