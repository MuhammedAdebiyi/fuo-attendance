import "dotenv/config";
import app from "./app.js";
import { env } from "./config/env.js";
import { connectDb } from "./config/db.js";

async function start() {
  await connectDb();
  app.listen(env.PORT, () => {
    console.log(`✓ API listening on http://localhost:${env.PORT} (${env.NODE_ENV})`);
  });
}

start().catch((err) => {
  console.error("✗ Could not start the server:\n ", err.message);
  process.exit(1);
});
