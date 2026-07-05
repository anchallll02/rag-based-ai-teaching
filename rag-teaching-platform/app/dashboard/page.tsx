"use client";
import { useState } from "react";
import Link from "next/link";

export default function TeacherDashboard() {
  const [courses, setCourses] = useState([
    { id: 1, name: "Sigma Web Development", videos: 18, status: "ready" },
    { id: 2, name: "Python Basics", videos: 5, status: "processing" },
  ]);

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-blue-400">CourseAI</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-400">👋 Hello, Teacher</span>
          <Link href="/login" className="px-4 py-2 bg-red-600 rounded-lg hover:bg-red-700 text-sm">
            Logout
          </Link>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-10 py-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold">My Courses</h2>
            <p className="text-gray-400 mt-1">Manage your courses and AI assistants</p>
          </div>
          <Link
            href="/dashboard/create-course"
            className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 font-semibold"
          >
            + Create Course
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <p className="text-gray-400 text-sm">Total Courses</p>
            <p className="text-4xl font-bold mt-1">2</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <p className="text-gray-400 text-sm">Total Videos</p>
            <p className="text-4xl font-bold mt-1">23</p>
          </div>
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <p className="text-gray-400 text-sm">Queries Answered</p>
            <p className="text-4xl font-bold mt-1 text-blue-400">150</p>
          </div>
        </div>

        {/* Courses List */}
        <div className="flex flex-col gap-4">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-gray-900 p-6 rounded-xl border border-gray-800 flex justify-between items-center"
            >
              <div>
                <h3 className="text-xl font-bold">{course.name}</h3>
                <p className="text-gray-400 mt-1">{course.videos} videos uploaded</p>
              </div>
              <div className="flex items-center gap-4">
                {/* Status Badge */}
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    course.status === "ready"
                      ? "bg-green-900 text-green-400"
                      : "bg-yellow-900 text-yellow-400"
                  }`}
                >
                  {course.status === "ready" ? "✅ Ready" : "⏳ Processing"}
                </span>
                <Link
                  href={`/dashboard/course/${course.id}`}
                  className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 text-sm"
                >
                  Manage →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}