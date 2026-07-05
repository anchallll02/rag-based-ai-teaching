import yt_dlp
import os
from groq import Groq
from sentence_transformers import SentenceTransformer
import pandas as pd
import joblib
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))
embedder = SentenceTransformer("all-MiniLM-L6-v2")

def download_audio(youtube_url: str, output_path: str = "temp_audio") -> tuple:
    ydl_opts = {
        "format": "bestaudio/best",
        "outtmpl": f"{output_path}.%(ext)s",
        "postprocessors": [{
            "key": "FFmpegExtractAudio",
            "preferredcodec": "mp3",
        }],
        "quiet": True
    }
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(youtube_url, download=True)
        title = info.get("title", "Unknown")
        number = info.get("playlist_index", 1) or 1
    return f"{output_path}.mp3", title, number

def transcribe_audio(audio_path: str) -> list:
    with open(audio_path, "rb") as f:
        transcript = client.audio.transcriptions.create(
            model="whisper-large-v3",
            file=f,
            response_format="verbose_json"
        )
    
    chunks = []
    for seg in transcript.segments:
        if len(seg.text.strip()) > 10:
            chunks.append({
                "text": seg.text.strip(),
                "start": seg.start,
                "end": seg.end
            })
    return chunks

def process_youtube_url(youtube_url: str, course_id: str):
    print(f"Downloading: {youtube_url}")
    audio_path, title, number = download_audio(youtube_url)

    print(f"Transcribing: {title}")
    chunks = transcribe_audio(audio_path)

    # Embeddings banao
    texts = [c["text"] for c in chunks]
    embeddings = embedder.encode(texts)

    for i, chunk in enumerate(chunks):
        chunk["title"] = title
        chunk["number"] = str(number)
        chunk["course_id"] = course_id
        chunk["embedding"] = embeddings[i]

    # Existing joblib mein add karo
    new_df = pd.DataFrame(chunks)
    try:
        existing_df = joblib.load("embeddings.joblib")
        combined_df = pd.concat([existing_df, new_df], ignore_index=True)
    except:
        combined_df = new_df

    joblib.dump(combined_df, "embeddings.joblib")

    # Cleanup
    if os.path.exists(audio_path):
        os.remove(audio_path)
    
    print(f"Done! {title} added — {len(chunks)} chunks.")
    return {"title": title, "chunks": len(chunks)}