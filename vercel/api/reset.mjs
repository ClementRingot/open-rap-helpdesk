// Vercel Cron (vercel.json, every night): the demonstration data again. Empties the tables of the
// application and loads db/seed.json; called by Vercel with `Authorization: Bearer $CRON_SECRET`.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { sql } from "kysely";
import { applySeed, createPostgresDatabase } from "@open-rap/runtime";

const dir = fileURLToPath(new URL("..", import.meta.url));

export default async function handler(request, response) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.authorization !== `Bearer ${secret}`) {
    response.statusCode = 401;
    response.end("unauthorized");
    return;
  }
  const model = JSON.parse(readFileSync(path.join(dir, "model", "model.json"), "utf8"));
  const db = createPostgresDatabase(process.env.DATABASE_URL, process.env.DATABASE_CA ? { ca: process.env.DATABASE_CA } : {});
  try {
    const tables = model.tables.filter((t) => t.standard !== true).map((t) => `"${t.name}"`);
    await sql.raw(`TRUNCATE ${tables.join(", ")}`).execute(db);
    const rows = await applySeed(db, model, dir);
    response.setHeader("content-type", "application/json");
    response.end(JSON.stringify({ reset: true, rows }));
  } finally {
    await db.destroy();
  }
}
