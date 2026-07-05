from pinecone import Pinecone
import joblib
from dotenv import load_dotenv
import os

load_dotenv()

pc = Pinecone(api_key=os.getenv("PINECONE_API_KEY"))
index = pc.Index("courseai")

df = joblib.load("embeddings.joblib")
print(f"Migrating {len(df)} chunks to Pinecone...")

batch_size = 100
vectors = []

for i, row in df.iterrows():
    vectors.append({
        "id": str(row["chunk_id"]),
        "values": row["embedding"].tolist(),
        "metadata": {
            "title": str(row["title"]),
            "number": str(row["number"]),
            "start": float(row["start"]),
            "end": float(row["end"]),
            "text": str(row["text"]),
            "course_id": str(row.get("course_id", "default"))
        }
    })

    if len(vectors) == batch_size:
        index.upsert(vectors=vectors)
        print(f"Uploaded {i+1} chunks...")
        vectors = []

if vectors:
    index.upsert(vectors=vectors)

print(f"Done! {len(df)} chunks uploaded to Pinecone!")