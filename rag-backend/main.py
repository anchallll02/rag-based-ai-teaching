from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np
import joblib
from groq import Groq
from sentence_transformers import SentenceTransformer
from dotenv import load_dotenv
import os
from youtube_processor import process_youtube_url

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))
embedder = SentenceTransformer("all-MiniLM-L6-v2")
df = joblib.load("embeddings.joblib")

class QueryRequest(BaseModel):
    question: str

class YoutubeRequest(BaseModel):
    url: str
    course_id: str

@app.get("/")
def root():
    return {"status": "CourseAI Backend Running!"}

@app.post("/query")
def query(request: QueryRequest):
    question_embedding = embedder.encode([request.question])
    
    similarities = cosine_similarity(
        np.vstack(df["embedding"]), question_embedding
    ).flatten()
    
    top_idx = similarities.argsort()[::-1][:5]
    new_df = df.loc[top_idx]

    prompt = f'''I am teaching web development in my Sigma web development course. Here are video subtitle chunks containing video title, video number, start time in seconds, end time in seconds, the text at that time:

{new_df[["title", "number", "start", "end", "text"]].to_json(orient="records")}
---------------------------------
"{request.question}"
User asked this question related to the video chunks, you have to answer in a human way (dont mention the above format, its just for you) where and how much content is taught in which video (in which video and at what timestamp) and guide the user to go to that particular video. If user asks unrelated question, tell him that you can only answer questions related to the course'''

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}]
    )

    answer = response.choices[0].message.content
    return {"answer": answer}

@app.post("/add-youtube")
def add_youtube(request: YoutubeRequest):
    try:
        result = process_youtube_url(request.url, request.course_id)
        
        global df
        df = joblib.load("embeddings.joblib")
        
        return {
            "status": "success",
            "title": result["title"],
            "chunks": result["chunks"]
        }
    except Exception as e:
        return {"status": "error", "message": str(e)}