import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const development = {
  client: "sqlite3",
  connection: {
    filename: path.join(__dirname, "../../dev.sql.db"),
  },
  migrations: {
    tableName: "migrations",
    directory: "./migrations",
  },
  useNullAsDefault: true,
};

export const production = {};
