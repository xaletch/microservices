import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { PrismaModule } from './infra/prisma/prisma.module';
import { ExampleModule } from "./modules/example/example.module";

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true }),
		PrismaModule,
		ExampleModule
	]
})
export class AppModule {}
