import { InjectRmqClient } from '@lidproject/common';
import { Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class MediaService {
  constructor(@InjectRmqClient("media.process") private readonly client: ClientProxy) {}

  upload(type: string, payload: object) {
    return lastValueFrom(this.client.emit(type, payload));
  }
}
