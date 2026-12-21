import { Injectable } from "@nestjs/common";
import { PrismaService } from "@/infra";
import { ExampleRequestInput, ExampleResponseInput } from "./dto";

@Injectable()
export class ExampleRepo {
  constructor(private readonly prisma: PrismaService) {}

  getTest({ a, b }: ExampleRequestInput): ExampleResponseInput {
    const result = (a + b) / 2;
    return { result }
  }
}

