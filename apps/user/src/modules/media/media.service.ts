import { PrismaService } from '@/infra';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MediaService {
  constructor(private readonly prisma: PrismaService) {}

  async uploadAvatar() {
    throw new Error("UPLOAD ERROR")
  }
}
