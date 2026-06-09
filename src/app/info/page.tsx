"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

const equipmentOptions = [
  { value: "bodyweight", label: "Bodyweight Only" },
  { value: "dumbbells", label: "Dumbbells" },
  { value: "barbell", label: "Barbell" },
  { value: "gym", label: "Full Gym" },
];

const goalOptions = [
  { value: "lose weight", label: "Lose Weight" },
  { value: "build muscle", label: "Build Muscle" },
  { value: "strength", label: "Increase Strength" },
  { value: "maintain", label: "Maintain Fitness" },
];

export default function InfoPage() {
  const { token, isLoading } = useAuth();
  const router = useRouter();

  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [equipment, setEquipment] = useState("bodyweight");
  const [goal, setGoal] = useState("build muscle");
  const [daysPerWeek, setDaysPerWeek] = useState("3");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isLoading && !token) {
      router.push("/login");
    }
  }, [isLoading, token, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/plan/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          age: Number(age),
          weight: Number(weight),
          equipment,
          goal,
          daysPerWeek: Number(daysPerWeek),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
        return;
      }

      localStorage.setItem("currentPlan", JSON.stringify(data.plan));
      router.push("/plan");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return <div className="flex justify-center items-center min-h-[80vh] text-gray-400">Loading...</div>;
  }

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4 py-8">
      <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-lg w-full max-w-md space-y-5">
        <h2 className="text-2xl font-bold text-center">Your Profile</h2>
        <p className="text-gray-400 text-sm text-center">Fill in your details to generate a personalized plan</p>

        {error && <p className="bg-red-600/20 text-red-400 text-sm p-3 rounded">{error}</p>}

        <div>
          <label className="block text-sm text-gray-400 mb-1">Age</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
            min={10}
            max={120}
            required
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">Weight (kg)</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
            min={20}
            max={500}
            required
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">Available Equipment</label>
          <select
            value={equipment}
            onChange={(e) => setEquipment(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            {equipmentOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">Goal</label>
          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            {goalOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">Days per Week</label>
          <select
            value={daysPerWeek}
            onChange={(e) => setDaysPerWeek(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:border-blue-500"
          >
            {[2, 3, 4, 5, 6].map((d) => (
              <option key={d} value={d}>{d} days</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white py-2 rounded font-medium transition-colors text-lg"
        >
          {loading ? "Generating..." : "Generate My Plan"}
        </button>
      </form>
    </div>
  );
}
