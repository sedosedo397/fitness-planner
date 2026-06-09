import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "fitness.db");

let db: Database.Database | null = null;

function getDb(): Database.Database {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    initTables();
  }
  return db;
}

function initTables() {
  db!.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS plans (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      age INTEGER NOT NULL,
      weight REAL NOT NULL,
      equipment TEXT NOT NULL,
      goal TEXT NOT NULL,
      days_per_week INTEGER NOT NULL,
      training_plan TEXT NOT NULL,
      diet_plan TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (user_id) REFERENCES users(id)
    );
  `);
}

export default getDb;
