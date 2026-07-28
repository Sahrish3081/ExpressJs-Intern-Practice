import sqlite3 from "sqlite3";
import { open } from "sqlite";
import path from "node:path";

const db = await open({
  filename: path.join("database.db"),
  driver: sqlite3.Database,
});

const tables = await db.all(`
SELECT name
FROM sqlite_master
WHERE type='table';
`);

console.table(tables);

await db.close();