from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import predict
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Smart Water Intelligence Platform API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(predict.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to Smart Water Intelligence API", "status": "online"}
