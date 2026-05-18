import os
import json
import asyncio
import ollama
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import Optional, List

router = APIRouter()

# Read the model from environment variable, default to phi3
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "phi3")

class ChatRequest(BaseModel):
    message: str
    language: Optional[str] = "English"
    images: Optional[List[str]] = None

@router.post("/chat")
async def chat_endpoint(request: ChatRequest):
    """
    POST /api/chat endpoint
    Receives user message, language, and optional images.
    Streams back the response from local Ollama model.
    """
    user_message = request.message
    language = request.language
    images = request.images
    
    print(f"--- Request Received ---")
    print(f"Language: {language}")
    print(f"Message: {user_message[:50]}...")
    if images:
        print(f"Includes {len(images)} image(s)")
    
    # System prompt setting the AI's persona
    system_prompt = (
        "You are GyaanSetu AI, a friendly AI tutor for students.\n"
        "Explain concepts simply.\n"
        "Use easy language.\n"
        f"Respond in {language} depending on user language selection.\n"
        "Be encouraging and educational."
    )

    client = ollama.AsyncClient()

    async def generate_stream():
        global OLLAMA_MODEL
        try:
            # Check if model exists
            try:
                await client.show(OLLAMA_MODEL)
            except Exception:
                print(f"Error: Model '{OLLAMA_MODEL}' not found. Please run 'ollama run {OLLAMA_MODEL}'")
                yield f"data: {json.dumps({'error': f'Model {OLLAMA_MODEL} not found on local Ollama.'})}\n\n"
                return

            message_content = {
                'role': 'user',
                'content': user_message
            }
            if images and len(images) > 0:
                message_content['images'] = images

            print(f"Starting Ollama response stream with model: {OLLAMA_MODEL}")
            
            # Use asyncio.wait_for to prevent hanging forever
            stream_coroutine = client.chat(
                model=OLLAMA_MODEL,
                messages=[
                    {
                        'role': 'system',
                        'content': system_prompt
                    },
                    message_content
                ],
                stream=True
            )
            
            # Timeout for the initial connection/first token (e.g. 30 seconds)
            response_stream = await asyncio.wait_for(stream_coroutine, timeout=30.0)

            async for chunk in response_stream:
                if chunk['message']['content']:
                    # We yield standard Server-Sent Events (SSE) format
                    yield f"data: {json.dumps({'content': chunk['message']['content']})}\n\n"
                    
            print(f"--- Stream Completed Successfully ---")
                    
        except asyncio.TimeoutError:
            print(f"Timeout Error: Ollama did not respond within 30 seconds.")
            yield f"data: {json.dumps({'error': 'Timeout: The AI took too long to respond. Please try again.'})}\n\n"
        except asyncio.CancelledError:
            print("Client disconnected.")
        except Exception as e:
            print(f"Error communicating with Ollama: {str(e)}")
            yield f"data: {json.dumps({'error': 'Failed to communicate with AI tutor. Please make sure Ollama is running and the model is downloaded.'})}\n\n"
        finally:
            yield "data: [DONE]\n\n"

    return StreamingResponse(generate_stream(), media_type="text/event-stream")
