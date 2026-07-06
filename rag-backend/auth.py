from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from pymongo import MongoClient
import bcrypt
import jwt
import os
from dotenv import load_dotenv
from datetime import datetime, timedelta

load_dotenv()

router = APIRouter()

# MongoDB connect
mongo_client = MongoClient(os.getenv("MONGODB_URI"))
db = mongo_client["courseai"]
users_collection = db["users"]

JWT_SECRET = os.getenv("JWT_SECRET")

class SignupRequest(BaseModel):
    name: str
    email: str
    password: str
    role: str

class LoginRequest(BaseModel):
    email: str
    password: str

def create_token(user_id: str, role: str):
    payload = {
        "user_id": user_id,
        "role": role,
        "exp": datetime.utcnow() + timedelta(days=7)
    }
    return jwt.encode(payload, JWT_SECRET, algorithm="HS256")

@router.post("/signup")
def signup(request: SignupRequest):
    try:
        existing = users_collection.find_one({"email": request.email})
        if existing:
            raise HTTPException(status_code=400, detail="Email already registered!")

        hashed = bcrypt.hashpw(request.password.encode(), bcrypt.gensalt())

        user = {
            "name": request.name,
            "email": request.email,
            "password": hashed,
            "role": request.role,
            "created_at": datetime.utcnow()
        }
        result = users_collection.insert_one(user)
        token = create_token(str(result.inserted_id), request.role)

        return {
            "token": token,
            "user": {
                "name": request.name,
                "email": request.email,
                "role": request.role
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/login")
def login(request: LoginRequest):
    try:
        user = users_collection.find_one({"email": request.email})
        if not user:
            raise HTTPException(status_code=404, detail="User not found!")

        if not bcrypt.checkpw(request.password.encode(), user["password"]):
            raise HTTPException(status_code=401, detail="Wrong password!")

        token = create_token(str(user["_id"]), user["role"])

        return {
            "token": token,
            "user": {
                "name": user["name"],
                "email": user["email"],
                "role": user["role"]
            }
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))