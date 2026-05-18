from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv
from routes import chat

load_dotenv()

app = FastAPI(
    title="GyaanSetu AI API",
    description="Backend API for the GyaanSetu AI learning assistant",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(chat.router, prefix="/api", tags=["Chat"])

@app.get("/")
async def root():
    return {"message": "Welcome to GyaanSetu AI API"}

@app.get("/health")
async def health_check():
    import ollama
    try:
        # Check if Ollama is running
        client = ollama.AsyncClient()
        # Just list models to verify connection
        await client.list()
        return {"status": "ok", "ollama_connected": True}
    except Exception as e:
        return {"status": "degraded", "ollama_connected": False, "error": str(e)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
