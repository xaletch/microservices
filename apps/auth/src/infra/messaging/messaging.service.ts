import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class MessagingService {
  constructor(@Inject("EVENTS_CLIENT") private readonly client: ClientProxy) {}

  publish(type: string, payload: object) {
    return lastValueFrom(this.client.emit(type, payload));
  }
}
