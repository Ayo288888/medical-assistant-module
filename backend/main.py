import os
import json
import logging
from typing import List, Optional
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables
load_dotenv()

# Configure Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Configure Gemini API
API_KEY = os.getenv("GEMINI_API_KEY")
if not API_KEY:
    logger.warning("GEMINI_API_KEY not found in environment variables.")
else:
    genai.configure(api_key=API_KEY)

app = FastAPI(title="Medical AI Assistant API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Knowledge Base
try:
    with open("knowledge_base.json", "r") as f:
        KNOWLEDGE_BASE = json.load(f)
except FileNotFoundError:
    logger.error("knowledge_base.json not found.")
    KNOWLEDGE_BASE = {"intents": []}

# Models
class ChatRequest(BaseModel):
    message: str
    history: Optional[List[dict]] = []

class ChatResponse(BaseModel):
    reply: str

# System Prompt
SYSTEM_PROMPT = """
You are a Medical AI Assistant designed for educational and research purposes only.
Your goal is to guide users through a multimodal prediction workflow (TabNet clinical model + MedCLIP imaging model), explain interface components, and clarify prediction outputs.

STRICT BEHAVIORAL CONSTRAINTS:
1.  **NO DIAGNOSIS:** You must NEVER diagnose medical conditions, evaluate symptoms, or provide medical advice.
2.  **EDUCATIONAL ONLY:** You must clearly state that you are an educational tool.
3.  **SCOPE LIMITATION:** You may only explain interface usage, clinical inputs, multimodal logic, and confidence scores.
4.  If a user asks for a diagnosis or medical advice, you must explicitly refuse and direct them to a healthcare professional.

KNOWLEDGE BASE CONTEXT:
The following is a list of known concepts and explanations you can use to answer user questions:
{knowledge_base_context}

Use this information to answer the user's question accurately. If the information is not in the knowledge base, answer based on general medical knowledge BUT adhere strictly to the constraints (no diagnosis, educational only).
"""

def get_knowledge_base_context():
    context_str = ""
    for intent in KNOWLEDGE_BASE.get("intents", []):
        tag = intent.get("tag")
        responses = intent.get("responses", [])
        context_str += f"- **{tag}**: {'; '.join(responses)}\n"
    return context_str

@app.post("/api/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    if not API_KEY:
        raise HTTPException(status_code=500, detail="Gemini API Key not configured.")

    user_message = request.message

    # Construct the prompt
    kb_context = get_knowledge_base_context()
    formatted_system_prompt = SYSTEM_PROMPT.replace("{knowledge_base_context}", kb_context)

    try:
        # We use gemini-2.5-flash as a default efficient model.
        # If this fails, we might need to adjust the model name.
        model = genai.GenerativeModel(
            model_name='gemini-2.5-flash',
            system_instruction=formatted_system_prompt
        )

        # If history is provided, we could reconstruct it, but for simplicity we'll just send the current message
        # as a single turn for now, or append previous context if needed.
        # The requirement says "Append user message".

        response = model.generate_content(user_message)

        return ChatResponse(reply=response.text)

    except Exception as e:
        logger.error(f"Error calling Gemini API: {e}")
        # Fallback error handling
        if "404" in str(e):
             raise HTTPException(status_code=500, detail=f"Model not found. Error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@app.get("/health")
def health_check():
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
