import app from "../backend/src/app.js";
import { connectDatabase } from "../backend/src/config/database.js";

let databaseConnection;

export default async function handler(req, res) {
  databaseConnection ??= connectDatabase();
  await databaseConnection;
  return app(req, res);
}
