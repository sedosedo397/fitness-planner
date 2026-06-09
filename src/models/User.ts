import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcryptjs";
import getDb from "@/lib/db";

export interface UserRow {
  id: string;
  name: string;
  email: string;
  password: string;
  created_at: string;
}

export async function createUser(name: string, email: string, password: string): Promise<UserRow> {
  const db = getDb();
  const id = uuidv4();
  const hashedPassword = await bcrypt.hash(password, 12);

  const stmt = db.prepare(
    "INSERT INTO users (id, name, email, password) VALUES (?, ?, ?, ?)"
  );
  stmt.run(id, name, email, hashedPassword);

  return { id, name, email, password: hashedPassword, created_at: new Date().toISOString() };
}

export function findUserByEmail(email: string): UserRow | undefined {
  const db = getDb();
  const stmt = db.prepare("SELECT * FROM users WHERE email = ?");
  return stmt.get(email) as UserRow | undefined;
}

export function findUserById(id: string): UserRow | undefined {
  const db = getDb();
  const stmt = db.prepare("SELECT * FROM users WHERE id = ?");
  return stmt.get(id) as UserRow | undefined;
}
