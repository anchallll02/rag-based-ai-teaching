from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pinecone import Pinecone
from groq import Groq
from sentence_transformers import SentenceTransformer
from dotenv import load_dotenv
import os
from youtube_processor import process_youtube_url
from auth import router as auth_router

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Auth router add karo
app.include_router(auth_router, prefix="/auth")

# Initialize
groq_client = Groq(api_key=os.getenv("GROQ_API_KEY"))
embedder = SentenceTransformer("all-MiniLM-L6-v2")
pc = Pinecone(api_key=os.getenv("PINECONE_API_KEY"))
index = pc.Index("courseai")

class QueryRequest(BaseModel):
    question: str
    course_id: str = "default"

class YoutubeRequest(BaseModel):
    url: str
    course_id: str

@app.get("/")
def root():
    return {"status": "CourseAI Backend Running!"}

@app.post("/query")
def query(request: QueryRequest):
    question_embedding = embedder.encode([request.question]).tolist()[0]

    results = index.query(
        vector=question_embedding,
        top_k=5,
        include_metadata=True,
        filter={"course_id": {"$eq": request.course_id}}
    )

    chunks = []
    for match in results.matches:
        chunks.append({
            "title": match.metadata["title"],
            "number": match.metadata["number"],
            "start": match.metadata["start"],
            "end": match.metadata["end"],
            "text": match.metadata["text"],
        })

    prompt = f'''I am teaching web development in my Sigma web development course. Here are video subtitle chunks containing video title, video number, start time in seconds, end time in seconds, the text at that time:

{chunks}
---------------------------------
"{request.question}"
User asked this question related to the video chunks, you have to answer in a human way (dont mention the above format, its just for you) where and how much content is taught in which video (in which video and at what timestamp) and guide the user to go to that particular video. If user asks unrelated question, tell him that you can only answer questions related to the course'''

    response = groq_client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}]
    )

    answer = response.choices[0].message.content
    return {"answer": answer}

@app.post("/add-youtube")
def add_youtube(request: YoutubeRequest):
    try:
        result = process_youtube_url(request.url, request.course_id, index, embedder)
        return {
            "status": "success",
            "title": result["title"],
            "chunks": result["chunks"]
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}