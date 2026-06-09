"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

interface FullPlan {
  _id: string;
  goal: string;
  equipment: string;
  daysPerWeek: number;
  trainingPlan: unknown;
  dietPlan: unknown;
  createdAt: string;
}

export default function PlansPage() {
  const { token, isLoading } = useAuth();
  const router = useRouter();
  const [plans, setPlans] = useState<FullPlan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && !token) {
      router.push("/login");
      return;
    }

    if (token) {
      fetch("/api/plan", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then((res) => res.json())
        .then((data) => setPlans(data.plans || []))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [isLoading, token, router]);

  const loadPlan = (plan: FullPlan) => {
    localStorage.setItem("currentPlan", JSON.stringify(plan));
    router.push("/plan");
  };

  if (isLoading || loading) {
    return <div className="flex justify-center items-center min-h-[80vh] text-gray-400">Loading...</div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Your Plan History</h1>

      {plans.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400 mb-4">No plans generated yet.</p>
          <button
            onClick={() => router.push("/info")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition-colors"
          >
            Create Your First Plan
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {plans.map((plan) => (
            <button
              key={plan._id}
              onClick={() => loadPlan(plan)}
              className="w-full bg-gray-800 hover:bg-gray-700 rounded-lg p-4 text-left transition-colors"
            >
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold capitalize">{plan.goal}</p>
                  <p className="text-sm text-gray-400">
                    {plan.daysPerWeek} days/week | {plan.equipment}
                  </p>
                </div>
                <p className="text-xs text-gray-500">
                  {new Date(plan.createdAt).toLocaleDateString()}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
