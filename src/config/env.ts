import { existsSync } from "node:fs";
import { env, loadEnvFile } from "node:process";

export function readConfig() {
  if (existsSync(".env")) {
    loadEnvFile();
  }

  const port = Number(env.PORT?.trim() || "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535.");
  }

  return { port };
}
