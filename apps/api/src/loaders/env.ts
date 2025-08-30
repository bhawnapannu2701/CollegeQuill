import dotenv from "dotenv";
import { existsSync } from "fs";
import { resolve } from "path";

// Try apps/api/.env first, then fall back to repo-root/.env
const CWD = process.cwd();
const localEnv = resolve(CWD, ".env");
const rootEnv = resolve(CWD, "../../.env");

dotenv.config({ path: existsSync(localEnv) ? localEnv : existsSync(rootEnv) ? rootEnv : undefined });

export type Env = {
  PORT: number;
  MONGO_URI: string;
  CORS_ORIGIN: string;
};

export function loadEnv(): Env {
  const PORT = Number(process.env.PORT || 8080); // default OK
  const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/collegequill";
  const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";

  return { PORT, MONGO_URI, CORS_ORIGIN };
}
