"use client";
import Link from "next/link";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Backend se connect karenge baad mein
    console.log("Login:", email, password);
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
      <div className="bg-gray-900 p-10 rounded-2xl border border-gray-800 w-full max-w-md">
        
        {/* Logo */}
        <h1 className="text-3xl font-bold text-blue-400 text-center mb-2">
          CourseAI
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Welcome back! Please login.
        </p>

        {/* Form */}
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-gray-400 text-sm mb-1 block">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500 text-white"
            />
          </div>
          <div>
            <label className="text-gray-400 text-sm mb-1 block">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500 text-white"
            />
          </div>

          <button
            onClick={handleLogin}
            className="w-full py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 mt-2"
          >
            Login
          </button>
        </div>

        {/* Links */}
        <p className="text-center text-gray-500 mt-6">
          Don't have an account?{" "}
          <Link href="/signup" className="text-blue-400 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}