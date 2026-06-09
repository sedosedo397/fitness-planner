"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  if (pathname === "/login" || pathname === "/signup") return null;

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-14">
          <Link href="/" className="text-lg font-bold tracking-tight">
            FitPlan
          </Link>
          <div className="flex items-center gap-4 text-sm">
            {user ? (
              <>
                <Link
                  href="/info"
                  className={`hover:text-gray-300 transition-colors ${pathname === "/info" ? "text-blue-400" : ""}`}
                >
                  My Info
                </Link>
                <Link
                  href="/plan"
                  className={`hover:text-gray-300 transition-colors ${pathname === "/plan" ? "text-blue-400" : ""}`}
                >
                  My Plan
                </Link>
                <Link
                  href="/plans"
                  className={`hover:text-gray-300 transition-colors ${pathname === "/plans" ? "text-blue-400" : ""}`}
                >
                  History
                </Link>
                <span className="text-gray-400">|</span>
                <span className="text-gray-300">{user.name}</span>
                <button
                  onClick={logout}
                  className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white text-xs transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hover:text-gray-300 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-white text-xs transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
