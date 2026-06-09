import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { getPlansByUserId } from "@/models/Plan";

export async function GET(request: NextRequest) {
  try {
    const userId = getUserFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const plans = getPlansByUserId(userId);

    const mapped = plans.map((p) => ({
      _id: p.id,
      age: p.age,
      weight: p.weight,
      equipment: p.equipment,
      goal: p.goal,
      daysPerWeek: p.days_per_week,
      trainingPlan: JSON.parse(p.training_plan),
      dietPlan: JSON.parse(p.diet_plan),
      createdAt: p.created_at,
    }));

    return NextResponse.json({ plans: mapped });
  } catch (error) {
    console.error("Get plans error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
