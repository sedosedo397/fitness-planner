"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <h1 className="text-4xl font-bold mb-4">
        Your Personalized <span className="text-blue-400">Fitness & Diet</span> Plan
      </h1>
      <p className="text-gray-400 text-lg max-w-xl mb-8">
        Enter your details, goals, and available equipment. Get a custom training schedule and meal plan tailored to you.
      </p>
      <Link
        href={user ? "/info" : "/signup"}
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-medium transition-colors"
      >
        {user ? "Create Your Plan" : "Get Started — It's Free"}
      </Link>
      {!user && (
        <p className="text-gray-500 text-sm mt-4">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-400 hover:underline">
            Log in
          </Link>
        </p>
      )}
    </div>
  );
}
