# 🎓 RAG-Based AI Teaching Assistant

A full-stack AI-powered teaching assistant that answers student questions with exact video numbers and timestamps from course videos. Built with RAG (Retrieval Augmented Generation) pipeline using Groq, Pinecone, and MongoDB.

---

## 🌟 Features

- 🎥 Upload course videos OR add YouTube links
- 🤖 AI answers student questions in natural language
- ⏱️ Returns exact video number and timestamp
- 👨‍🏫 Separate Teacher and Student dashboards
- 🔐 JWT Authentication with MongoDB
- ⚡ Fast responses using Groq LLaMA 3.3
- 🗄️ Persistent vector storage with Pinecone

---

## 🏗️ Project Structure

```
rag-based-ai-teaching/
├── rag-backend/
│   ├── main.py
│   ├── auth.py
│   ├── youtube_processor.py
│   ├── pinecone_setup.py
│   ├── migrate_to_pinecone.py
│   ├── requirements.txt
│   └── .env
├── rag-teaching-platform/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── dashboard/create-course/page.tsx
│   │   └── chat/page.tsx
│   └── .env.local
├── mp3_to_json.py
├── preprocess_json.py
├── process_incoming.py
└── video_to_mp3.py
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16, TypeScript, Tailwind CSS |
| Backend | FastAPI, Python |
| LLM | Groq (LLaMA 3.3 70B) |
| Embeddings | Sentence Transformers (all-MiniLM-L6-v2) |
| Vector DB | Pinecone |
| Database | MongoDB Atlas |
| Transcription | Groq Whisper Large V3 |
| Video Download | yt-dlp, FFmpeg |
| Auth | JWT + bcrypt |

---

## ⚙️ Prerequisites

- Python 3.10+
- Node.js 18+
- Bun (https://bun.sh)
- FFmpeg (https://ffmpeg.org/download.html)
- Git

---

## 🔑 API Keys Required

| Service | Get Key From | Free? |
|---|---|---|
| Groq | https://console.groq.com | ✅ Free |
| Pinecone | https://pinecone.io | ✅ Free |
| MongoDB Atlas | https://mongodb.com/atlas | ✅ Free |

---

## 🚀 Setup Guide

### Step 1 — Clone the Repository

```bash
git clone https://github.com/anchalll02/rag-based-ai-teaching.git
cd rag-based-ai-teaching
```

### Step 2 — Backend Setup

```bash
cd rag-backend
python -m venv venv

# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

pip install -r requirements.txt
```

### Step 3 — Backend Environment Variables

Create `.env` file inside `rag-backend/`:

```env
GROQ_API_KEY=your_groq_api_key
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX=courseai
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/courseai?retryWrites=true&w=majority
JWT_SECRET=your_random_secret_key
```

### Step 4 — Setup Pinecone Index

```bash
python pinecone_setup.py
```

### Step 5 — (Optional) Use Existing Video Data

```bash
python ../video_to_mp3.py
python ../mp3_to_json.py
python ../preprocess_json.py
python migrate_to_pinecone.py
```

### Step 6 — Start Backend Server

```bash
uvicorn main:app --reload --port 8000
```

Backend running at: `http://localhost:8000`

### Step 7 — Frontend Setup

```bash
cd rag-teaching-platform
bun install
```

### Step 8 — Frontend Environment Variables

Create `.env.local` inside `rag-teaching-platform/`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Step 9 — Start Frontend

```bash
bun run dev
```

Frontend running at: `http://localhost:3000`

---

## 📱 How to Use

### As a Teacher
1. Go to `http://localhost:3000`
2. Click **Get Started** → **I am a Teacher**
3. Create your account
4. Go to **Dashboard** → **Create Course**
5. Paste a YouTube link OR upload video files
6. Wait for processing to complete
7. Share the chat link with your students

### As a Student
1. Go to `http://localhost:3000`
2. Click **Get Started** → **I am a Student**
3. Create your account
4. Go to **Chat**
5. Ask any question about the course
6. Get instant answers with exact video numbers and timestamps!

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Health check |
| POST | `/auth/signup` | Register new user |
| POST | `/auth/login` | Login user |
| POST | `/query` | Ask a question |
| POST | `/add-youtube` | Add YouTube video |

---

## 🧠 How RAG Pipeline Works

```
User Question
      ↓
Convert to Embedding (Sentence Transformers)
      ↓
Search Pinecone for Top 5 Similar Chunks
      ↓
Build Prompt with Retrieved Chunks
      ↓
Send to Groq LLaMA 3.3
      ↓
Answer with Video Number + Timestamp
```

---

## 🎥 YouTube Video Pipeline

```
YouTube URL
      ↓
Download Audio (yt-dlp + FFmpeg)
      ↓
Transcribe (Groq Whisper Large V3)
      ↓
Generate Embeddings (Sentence Transformers)
      ↓
Store in Pinecone
```

---

## 🚀 Deployment

### Frontend — Vercel
1. Go to https://vercel.com
2. Import GitHub repo
3. Set Root Directory: `rag-teaching-platform`
4. Add environment variable:
```
NEXT_PUBLIC_API_URL=your_render_backend_url
```
5. Deploy!

### Backend — Render
1. Go to https://render.com
2. New → Web Service
3. Connect GitHub repo
4. Settings:
```
Root Directory: rag-backend
Build Command: pip install -r requirements.txt
Start Command: uvicorn main:app --host 0.0.0.0 --port 8000
```
5. Add all environment variables
6. Deploy!

---

## 📝 License

MIT License — Free to use for personal and commercial projects.

---

## 🙋 Author

Made with love by [Anchal](https://github.com/anchallll02)

---

## If this project helped you, please give it a star!