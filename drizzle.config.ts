import { loadEnvFile } from "node:process";
import { defineConfig } from "drizzle-kit";

try {
  loadEnvFile(".env");
} catch {
  // The shell or CI may provide DATABASE_URL directly.
}

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is required to run drizzle-kit");

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  // Netlify Database applies SQL migrations from this directory during deploys.
  out: "./netlify/database/migrations",
  dbCredentials: { url },
});
