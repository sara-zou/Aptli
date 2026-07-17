import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  dbCredentials: {
    url: "postgresql://user:password@host:port/dbname"
  },
  schema: "./server/utils/schemas/auth.ts",
  out: "./migrations",
});
