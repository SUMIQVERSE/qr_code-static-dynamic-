from fastapi import FastAPI, HTTPException
from fastapi.responses import RedirectResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pymongo import MongoClient
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["YOUR_FRONTEND_URL","http://localhost:3000"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

MONGO_URI = os.environ.get("MONGO_URI")
client = MongoClient(MONGO_URI)
db = client["qr_db"]
urls_collection = db["urls"]

class QRRequest(BaseModel):
    longUrl: str
    shortId: str

@app.get("/")
async def root():
    return {"status": "online", "message": "Dynamic QR API is running"}

@app.post("/api/generate")
async def generate_qr(data: QRRequest):
    result = urls_collection.update_one(
        {"shortId": data.shortId},
        {
            "$set": {"longUrl": data.longUrl},
            "$setOnInsert": {"clicks": 0}
        },
        upsert=True
    )
    msg = "Existing QR Updated!" if result.matched_count > 0 else "New QR Created!"
    return {"status": "success", "message": msg, "shortId": data.shortId}

@app.get("/qr/{short_id}")
async def redirect_to_url(short_id: str):
    result = urls_collection.find_one({"shortId": short_id})
    if result:
        urls_collection.update_one({"shortId": short_id}, {"$inc": {"clicks": 1}})
        return RedirectResponse(url=result["longUrl"])
    raise HTTPException(status_code=404, detail="QR Code not found.")