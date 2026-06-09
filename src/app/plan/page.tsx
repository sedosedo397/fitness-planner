"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

interface Plan {
  _id: string;
  age: number;
  weight: number;
  equipment: string;
  goal: string;
  daysPerWeek: number;
  trainingPlan: {
    split: string;
    days: { day: number; focus: string; exercises: string[] }[];
    setsReps: { sets: string; reps: string };
    restTime: string;
  };
  dietPlan: {
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    mealPlan: { meal: string; foods: string[] }[];
    tips: string[];
  };
  createdAt: string;
}

export default function PlanPage() {
  const { token, isLoading } = useAuth();
  const router = useRouter();
  const [plan, setPlan] = useState<Plan | null>(null);

  useEffect(() => {
    if (!isLoading && !token) {
      router.push("/login");
      return;
    }

    const stored = localStorage.getItem("currentPlan");
    if (stored) {
      setPlan(JSON.parse(stored));
    }
  }, [isLoading, token, router]);

  if (isLoading) {
    return <div className="flex justify-center items-center min-h-[80vh] text-gray-400">Loading...</div>;
  }

  if (!plan) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">No Plan Found</h2>
        <p className="text-gray-400 mb-6">You haven&apos;t generated a plan yet.</p>
        <button
          onClick={() => router.push("/info")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition-colors"
        >
          Create Your Plan
        </button>
      </div>
    );
  }

  const goalEmoji: Record<string, string> = {
    "lose weight": "🔥",
    "build muscle": "💪",
    "strength": "🏋️",
    "maintain": "✅",
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold">
          {goalEmoji[plan.goal] || "🏆"} Your {plan.goal} Plan
        </h1>
        <p className="text-gray-400 mt-1">
          {plan.daysPerWeek} days/week | {plan.equipment} | Age: {plan.age} | Weight: {plan.weight}kg
        </p>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Training Plan — {plan.trainingPlan.split}</h2>
        <p className="text-sm text-gray-400 mb-4">
          Sets: {plan.trainingPlan.setsReps.sets} × {plan.trainingPlan.setsReps.reps} reps | Rest: {plan.trainingPlan.restTime}
        </p>
        <div className="grid gap-4">
          {plan.trainingPlan.days.map((day) => (
            <div key={day.day} className="bg-gray-700 rounded p-4">
              <h3 className="font-semibold text-blue-400 mb-2">Day {day.day} — {day.focus}</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                {day.exercises.map((ex, i) => (
                  <li key={i}>{ex}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-4">Diet Plan</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-700 rounded p-3 text-center">
            <p className="text-2xl font-bold text-yellow-400">{plan.dietPlan.calories}</p>
            <p className="text-xs text-gray-400">Calories</p>
          </div>
          <div className="bg-gray-700 rounded p-3 text-center">
            <p className="text-2xl font-bold text-blue-400">{plan.dietPlan.protein}g</p>
            <p className="text-xs text-gray-400">Protein</p>
          </div>
          <div className="bg-gray-700 rounded p-3 text-center">
            <p className="text-2xl font-bold text-green-400">{plan.dietPlan.carbs}g</p>
            <p className="text-xs text-gray-400">Carbs</p>
          </div>
          <div className="bg-gray-700 rounded p-3 text-center">
            <p className="text-2xl font-bold text-orange-400">{plan.dietPlan.fats}g</p>
            <p className="text-xs text-gray-400">Fats</p>
          </div>
        </div>

        <div className="grid gap-4">
          {plan.dietPlan.mealPlan.map((meal) => (
            <div key={meal.meal} className="bg-gray-700 rounded p-4">
              <h3 className="font-semibold text-green-400 mb-2">{meal.meal}</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
                {meal.foods.map((food, i) => (
                  <li key={i}>{food}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-gray-700/50 rounded p-4">
          <h3 className="font-semibold mb-2">Tips</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-300 text-sm">
            {plan.dietPlan.tips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
