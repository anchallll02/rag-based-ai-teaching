import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-blue-400">CourseAI</h1>
        <div className="flex gap-4">
          <Link href="/login" className="px-4 py-2 text-gray-300 hover:text-white">
            Login
          </Link>
          <Link href="/signup" className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h2 className="text-5xl font-bold mb-6 leading-tight">
          AI Teaching Assistant <br />
          <span className="text-blue-400">For Your Course</span>
        </h2>
        <p className="text-gray-400 text-xl mb-10 max-w-2xl">
          Upload your course videos and let AI answer your students' questions
          with exact video numbers and timestamps — instantly.
        </p>
        <div className="flex gap-4">
          <Link href="/signup?role=teacher" className="px-8 py-3 bg-blue-600 rounded-lg text-lg hover:bg-blue-700">
            I'm a Teacher
          </Link>
          <Link href="/signup?role=student" className="px-8 py-3 border border-gray-600 rounded-lg text-lg hover:border-blue-400">
            I'm a Student
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-10 py-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
          <div className="text-4xl mb-4">🎥</div>
          <h3 className="text-xl font-bold mb-2">Upload Videos</h3>
          <p className="text-gray-400">Upload your course videos and our AI processes them automatically.</p>
        </div>
        <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
          <div className="text-4xl mb-4">🤖</div>
          <h3 className="text-xl font-bold mb-2">AI Powered Search</h3>
          <p className="text-gray-400">Students ask questions in natural language and get instant answers.</p>
        </div>
        <div className="bg-gray-900 p-8 rounded-xl border border-gray-800">
          <div className="text-4xl mb-4">⏱️</div>
          <h3 className="text-xl font-bold mb-2">Exact Timestamps</h3>
          <p className="text-gray-400">Every answer includes the exact video number and timestamp.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-600 border-t border-gray-800">
        <p>© 2026 CourseAI. All rights reserved.</p>
      </footer>
    </main>
  );
}