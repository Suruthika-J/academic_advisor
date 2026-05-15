// server/src/config/env.js
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Get current directory (server/src/config)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Try loading from server root first (Render deployment: .env lives at server/.env)
// Fall back to monorepo root (local dev: .env lives at academic-advisor/.env)
const serverRootEnv = path.resolve(__dirname, "../../.env");   // server/.env
const repoRootEnv   = path.resolve(__dirname, "../../../.env"); // academic-advisor/.env

const result = dotenv.config({ path: serverRootEnv });
if (result.error) {
  // Not found at server root – try repo root (local dev monorepo)
  dotenv.config({ path: repoRootEnv });
}

export default process.env;
