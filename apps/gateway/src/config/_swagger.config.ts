import { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

export function swaggerConfig(app: INestApplication) {
	const config = new DocumentBuilder().setTitle("API").setDescription("").addBearerAuth().build();
	const swaggerDocument = SwaggerModule.createDocument(app, config);
	SwaggerModule.setup("docs", app, swaggerDocument);
}
