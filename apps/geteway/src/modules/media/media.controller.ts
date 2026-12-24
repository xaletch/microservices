import { Controller, Post } from '@nestjs/common';
import { MediaService } from './media.service';

@Controller('media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post()
  async upload() {
    const key = "a01e284d-e6de-461e-bf85-0a282ba286c7.png";
    await this.mediaService.upload("media.uploaded", { userId: "1", bucket: "uploads", key });

    return { key }
  }
}
