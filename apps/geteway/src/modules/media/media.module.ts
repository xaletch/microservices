import { Module } from '@nestjs/common';
import { MediaService } from './media.service';
import { MediaController } from './media.controller';
import { RmqModule } from '@lidproject/common';

@Module({
  imports: [RmqModule.register(["media.process"])],
  controllers: [MediaController],
  providers: [MediaService],
})
export class MediaModule {}
