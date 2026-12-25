import { RmqModule } from "@lidproject/common";
import { Module } from "@nestjs/common";
import { StorageModule } from "@/infra/storage/storage.module";
import { UserModule } from "../user/user.module";
import { MediaController } from "./media.controller";
import { MediaService } from "./media.service";

@Module({
	imports: [RmqModule.register(["media.process"]), StorageModule, UserModule],
	controllers: [MediaController],
	providers: [MediaService]
})
export class MediaModule {}
