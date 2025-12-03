/* 
  load a database client based on the environment variable NODE_ENV
  dotenv needed here as process.env.NODE_ENV is not available when running knex CLI commands
*/

import path from "path";
import { fileURLToPath } from "url";

import dotenv from "dotenv";
dotenv.config({ path: "../../.env", quiet: true });

const currentDir = path.dirname(fileURLToPath(import.meta.url));

export const development = {
  client: "sqlite3",
  connection: {
    filename: path.join(currentDir, "../../dev.sql.db"),
  },
  migrations: {
    tableName: "migrations",
    directory: "./migrations",
  },
  useNullAsDefault: true,
};

export const production = {
  client: "sqlite3",
  connection: {
    filename: path.join(currentDir, "../../prd.sql.db"),
  },
  migrations: {
    tableName: "migrations",
    directory: "./migrations",
  },
  useNullAsDefault: true,
};
