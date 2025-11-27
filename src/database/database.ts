import db from "./index.ts";

export class Database {
  public static ping = async function ping() {
    try {
      await db.raw("SELECT 1");
      console.log(`Server is connected to database.`);
    } catch (err: any) {
      console.error("Database connection failed:", err.message);
      process.exit(1);
    }
  };
}
