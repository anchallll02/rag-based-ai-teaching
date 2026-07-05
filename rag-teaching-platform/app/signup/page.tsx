"use client";
import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";

export default function Signup() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "student";
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState(role);

  const handleSignup = () => {
    console.log("Signup:", name, email, password, selectedRole);
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
      <div className="bg-gray-900 p-10 rounded-2xl border border-gray-800 w-full max-w-md">
        
        {/* Logo */}
        <h1 className="text-3xl font-bold text-blue-400 text-center mb-2">
          CourseAI
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Create your account
        </p>

        {/* Role Toggle */}
        <div className="flex gap-2 mb-6 bg-gray-800 p-1 rounded-lg">
          <button
            onClick={() => setSelectedRole("teacher")}
            className={`flex-1 py-2 rounded-lg font-semibold transition ${
              selectedRole === "teacher"
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            👨‍🏫 Teacher
          </button>
          <button
            onClick={() => setSelectedRole("student")}
            className={`flex-1 py-2 rounded-lg font-semibold transition ${
              selectedRole === "student"
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            👨‍🎓 Student
          </button>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-gray-400 text-sm mb-1 block">Name</label>
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500 text-white"
            />
          </div>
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
            onClick={handleSignup}
            className="w-full py-3 bg-blue-600 rounded-lg font-semibold hover:bg-blue-700 mt-2"
          >
            Create Account
          </button>
        </div>

        {/* Links */}
        <p className="text-center text-gray-500 mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}