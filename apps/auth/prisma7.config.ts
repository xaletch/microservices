import "dotenv/config";
import { defineConfig, env } from "prisma/config";

type Env = {
	POSTGRES_DATABASE_URL: string;
};

export default defineConfig({
	schema: "db/schema.prisma",
	migrations: {
		path: "db/migrations",
		seed: "tsx db/seed.ts"
	},
	datasource: {
		url: env<Env>("POSTGRES_DATABASE_URL")
	}
});
