import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { createPlan } from "@/models/Plan";
import { generatePlan } from "@/lib/planGenerator";

export async function POST(request: NextRequest) {
  try {
    const userId = getUserFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { age, weight, equipment, goal, daysPerWeek } = await request.json();

    if (!age || !weight || !equipment || !goal || !daysPerWeek) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    const { trainingPlan, dietPlan } = generatePlan({ age, weight, equipment, goal, daysPerWeek });

    const plan = createPlan(userId, age, weight, equipment, goal, daysPerWeek, trainingPlan, dietPlan);

    return NextResponse.json({
      plan: {
        _id: plan.id,
        age: plan.age,
        weight: plan.weight,
        equipment: plan.equipment,
        goal: plan.goal,
        daysPerWeek: plan.days_per_week,
        trainingPlan,
        dietPlan,
        createdAt: plan.created_at,
      },
    }, { status: 201 });
  } catch (error) {
    console.error("Generate plan error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
