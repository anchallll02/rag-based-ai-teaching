"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CreateCourse() {
  const router = useRouter();
  const [courseName, setCourseName] = useState("");
  const [description, setDescription] = useState("");
  const [videos, setVideos] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);

  // YouTube states
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const [ytLoading, setYtLoading] = useState(false);
  const [ytSuccess, setYtSuccess] = useState("");

  const handleVideoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setVideos(Array.from(e.target.files));
    }
  };

  const handleSubmit = async () => {
    if (!courseName || videos.length === 0) {
      alert("Course name aur kam se kam ek video zaroori hai!");
      return;
    }
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      router.push("/dashboard");
    }, 2000);
  };

  const handleYoutubeAdd = async () => {
    if (!youtubeUrl) return;
    setYtLoading(true);
    setYtSuccess("");
    try {
      const res = await fetch("http://localhost:8000/add-youtube", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: youtubeUrl,
          course_id: "course_1",
        }),
      });
      const data = await res.json();
      if (data.status === "success") {
        setYtSuccess(`✅ "${data.title}" added! ${data.chunks} chunks created.`);
      } else {
        setYtSuccess(`❌ Error: ${data.message}`);
      }
      setYoutubeUrl("");
    } catch (e) {
      setYtSuccess("❌ Server se connect nahi ho pa raha!");
    } finally {
      setYtLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5 border-b border-gray-800">
        <h1 className="text-2xl font-bold text-blue-400">CourseAI</h1>
        <Link href="/dashboard" className="text-gray-400 hover:text-white">
          ← Back to Dashboard
        </Link>
      </nav>

      <div className="max-w-2xl mx-auto px-10 py-10">
        <h2 className="text-3xl font-bold mb-2">Create New Course</h2>
        <p className="text-gray-400 mb-10">
          Upload your videos or add YouTube links
        </p>

        <div className="flex flex-col gap-6">
          {/* Course Name */}
          <div>
            <label className="text-gray-400 text-sm mb-2 block">
              Course Name *
            </label>
            <input
              type="text"
              placeholder="e.g. Sigma Web Development"
              value={courseName}
              onChange={(e) => setCourseName(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500 text-white"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-gray-400 text-sm mb-2 block">
              Description
            </label>
            <textarea
              placeholder="What will students learn?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full px-4 py-3 bg-gray-800 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500 text-white resize-none"
            />
          </div>

          {/* YouTube Section */}
          <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h3 className="text-lg font-bold mb-1">🎥 Add YouTube Video</h3>
            <p className="text-gray-500 text-sm mb-4">
              Paste YouTube link — AI automatically download, transcribe aur
              process karega
            </p>
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="https://youtube.com/watch?v=..."
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                className="flex-1 px-4 py-3 bg-gray-800 rounded-lg border border-gray-700 focus:outline-none focus:border-blue-500 text-white"
              />
              <button
                onClick={handleYoutubeAdd}
                disabled={ytLoading || !youtubeUrl}
                className={`px-6 py-3 rounded-lg font-semibold transition ${
                  ytLoading || !youtubeUrl
                    ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {ytLoading ? "⏳ Processing..." : "▶ Add"}
              </button>
            </div>
            {ytSuccess && (
              <p className="mt-3 text-sm text-green-400">{ytSuccess}</p>
            )}
          </div>

          {/* Video Upload */}
          <div>
            <label className="text-gray-400 text-sm mb-2 block">
              Or Upload Videos Directly
            </label>
            <div
              className="border-2 border-dashed border-gray-700 rounded-xl p-10 text-center hover:border-blue-500 transition cursor-pointer"
              onClick={() => document.getElementById("video-input")?.click()}
            >
              <div className="text-5xl mb-4">📁</div>
              <p className="text-gray-400">
                Click to select videos or drag and drop
              </p>
              <p className="text-gray-600 text-sm mt-1">
                MP4, MKV, AVI supported
              </p>
              <input
                id="video-input"
                type="file"
                multiple
                accept="video/*"
                onChange={handleVideoSelect}
                className="hidden"
              />
            </div>

            {/* Selected Videos List */}
            {videos.length > 0 && (
              <div className="mt-4 flex flex-col gap-2">
                {videos.map((video, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-gray-800 px-4 py-3 rounded-lg"
                  >
                    <span className="text-blue-400">🎬</span>
                    <span className="text-sm text-gray-300">{video.name}</span>
                    <span className="text-xs text-gray-500 ml-auto">
                      {(video.size / 1024 / 1024).toFixed(1)} MB
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={uploading}
            className={`w-full py-4 rounded-lg font-semibold text-lg transition ${
              uploading
                ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {uploading ? "⏳ Creating Course..." : "🚀 Create Course"}
          </button>
        </div>
      </div>
    </main>
  );
}