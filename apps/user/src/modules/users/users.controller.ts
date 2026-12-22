import { Controller, UseInterceptors } from '@nestjs/common';
import { UsersService } from './users.service';
import { EventPattern, Payload } from '@nestjs/microservices';
import { AckInterceptor } from '@/infra/rmq/interceptors';
import { AccountCreated } from '@lidproject/contracts';

@UseInterceptors(AckInterceptor)
@Controller()
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @EventPattern("account.created")
  async onAccountCreated(@Payload() data: AccountCreated) {
    await this.usersService.createIfNotExist(data);
  }
}
