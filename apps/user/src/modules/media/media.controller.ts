import { Controller } from '@nestjs/common';
import { MediaService } from './media.service';
import { RmqEvent } from '@lidproject/common';
import { Payload } from '@nestjs/microservices';
import { MEDIA_CONSUMER } from '@/shared/constants';

@Controller()
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @RmqEvent("media.processed", MEDIA_CONSUMER)
  onMediaProcessed(@Payload() data: object): Promise<void> {
    console.log(data);
    return this.mediaService.uploadAvatar();
  }
}
