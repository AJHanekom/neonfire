// Load configuration
import db from "./db/index.js";

const ENV = process.env.NODE_ENV;
const PORT = process.env.PORT;

import app from "./app.ts";

app.listen(PORT, async () => {
  console.log(`Server running in ${ENV} mode on port ${PORT}`);
  testDatabaseConnection();
});

async function testDatabaseConnection() {
  try {
    await db.raw("SELECT 1");
    console.log(`Server is connected to database.`);
  } catch (err: any) {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  }
}
