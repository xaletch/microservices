import { Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { MediaService } from './media.service';
import { ConfigService } from '@nestjs/config';
import { ApiOperation } from '@nestjs/swagger';
import { AuthorizedUser, Protected } from '@/shared/decorators';

@Controller('media')
export class MediaController {
  private readonly UPLOAD_BUCKET: string;

  constructor(
    private readonly cs: ConfigService,
    private readonly ms: MediaService
  ) {
    this.UPLOAD_BUCKET = this.cs.getOrThrow<string>("UPLOADS_BUCKET");
  }

  @ApiOperation({ summary: "Загрузить фото профиля" })
  @Protected()
  @Post()
  @HttpCode(HttpStatus.OK)
  async upload(@AuthorizedUser() userId: string) {
    const avatarId = "a01e284d-e6de-461e-bf85-0a282ba286c7";
    const key = "a01e284d-e6de-461e-bf85-0a282ba286c7.png";

    await this.ms.upload(
      "media.uploaded",
      {
        userId,
        avatarId: avatarId,
        bucket: this.UPLOAD_BUCKET,
        key,
      }
    );

    return { key }
  }
}
