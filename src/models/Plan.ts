import { v4 as uuidv4 } from "uuid";
import getDb from "@/lib/db";

export interface PlanRow {
  id: string;
  user_id: string;
  age: number;
  weight: number;
  equipment: string;
  goal: string;
  days_per_week: number;
  training_plan: string;
  diet_plan: string;
  created_at: string;
}

export function createPlan(
  userId: string,
  age: number,
  weight: number,
  equipment: string,
  goal: string,
  daysPerWeek: number,
  trainingPlan: unknown,
  dietPlan: unknown
): PlanRow {
  const db = getDb();
  const id = uuidv4();
  const now = new Date().toISOString();

  const stmt = db.prepare(
    `INSERT INTO plans (id, user_id, age, weight, equipment, goal, days_per_week, training_plan, diet_plan, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );

  stmt.run(
    id,
    userId,
    age,
    weight,
    equipment,
    goal,
    daysPerWeek,
    JSON.stringify(trainingPlan),
    JSON.stringify(dietPlan),
    now
  );

  return {
    id,
    user_id: userId,
    age,
    weight,
    equipment,
    goal,
    days_per_week: daysPerWeek,
    training_plan: JSON.stringify(trainingPlan),
    diet_plan: JSON.stringify(dietPlan),
    created_at: now,
  };
}

export function getPlansByUserId(userId: string): PlanRow[] {
  const db = getDb();
  const stmt = db.prepare(
    "SELECT * FROM plans WHERE user_id = ? ORDER BY created_at DESC"
  );
  return stmt.all(userId) as PlanRow[];
}

export function getPlanById(id: string): PlanRow | undefined {
  const db = getDb();
  const stmt = db.prepare("SELECT * FROM plans WHERE id = ?");
  return stmt.get(id) as PlanRow | undefined;
}
