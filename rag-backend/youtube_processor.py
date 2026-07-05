import yt_dlp
import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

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
        # Dict ya object dono handle karo
        if isinstance(seg, dict):
            text = seg.get("text", "")
            start = seg.get("start", 0)
            end = seg.get("end", 0)
        else:
            text = seg.text
            start = seg.start
            end = seg.end

        if len(text.strip()) > 10:
            chunks.append({
                "text": text.strip(),
                "start": start,
                "end": end
            })
    return chunks

def process_youtube_url(youtube_url: str, course_id: str, index, embedder):
    print(f"Downloading: {youtube_url}")
    audio_path, title, number = download_audio(youtube_url)

    print(f"Transcribing: {title}")
    chunks = transcribe_audio(audio_path)

    if not chunks:
        if os.path.exists(audio_path):
            os.remove(audio_path)
        raise Exception("No chunks extracted from audio!")

    texts = [c["text"] for c in chunks]
    embeddings = embedder.encode(texts)

    vectors = []
    for i, chunk in enumerate(chunks):
        vectors.append({
            "id": f"{course_id}_{title}_{i}".replace(" ", "_")[:512],
            "values": embeddings[i].tolist(),
            "metadata": {
                "title": title,
                "number": str(number),
                "start": float(chunk["start"]),
                "end": float(chunk["end"]),
                "text": chunk["text"],
                "course_id": course_id
            }
        })

    # Batch mein upload karo
    batch_size = 100
    for i in range(0, len(vectors), batch_size):
        batch = vectors[i:i + batch_size]
        index.upsert(vectors=batch)
        print(f"Uploaded {min(i + batch_size, len(vectors))}/{len(vectors)} chunks...")

    # Cleanup
    if os.path.exists(audio_path):
        os.remove(audio_path)

    print(f"Done! {title} — {len(chunks)} chunks uploaded to Pinecone!")
    return {"title": title, "chunks": len(chunks)}