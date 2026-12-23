
import os
from functools import lru_cache
from pathlib import Path

import requests
from bs4 import BeautifulSoup
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from groq import Groq
from pydantic import BaseModel, Field


# Load .env locally. Render will provide environment variables directly.
BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_MODEL = os.getenv("GROQ_MODEL", "openai/gpt-oss-120b")

if not GROQ_API_KEY:
    raise RuntimeError("GROQ_API_KEY environment variable is missing.")

client = Groq(api_key=GROQ_API_KEY)

PORTFOLIO_URL = "https://harshchandak.vercel.app/"


app = FastAPI(
    title="Harsh Chandak Portfolio Chatbot API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://harshchandak.vercel.app",
        "http://localhost:5500",
        "http://127.0.0.1:5500",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)


class ChatRequest(BaseModel):
    question: str = Field(min_length=1, max_length=2000)


@lru_cache(maxsize=1)
def get_portfolio_context():
    """Fetch portfolio content once and cache it for this process."""

    try:
        response = requests.get(
            PORTFOLIO_URL,
            timeout=15,
            headers={"User-Agent": "PortfolioChatbot/1.0"}
        )
        response.raise_for_status()

        soup = BeautifulSoup(response.text, "html.parser")

        for tag in soup([
            "script", "style", "noscript", "svg",
            "iframe", "nav", "footer"
        ]):
            tag.decompose()

        main_content = soup.find("main") or soup.body or soup
        content = main_content.get_text(separator=" ", strip=True)

        if content:
            return content[:15000]

    except requests.RequestException as error:
        print(f"Portfolio scraping failed: {error}")

    # Optional fallback file, if you choose to include one.
    knowledge_file = BASE_DIR / "knowledge_base.txt"

    if knowledge_file.exists():
        return knowledge_file.read_text(encoding="utf-8")[:15000]

    return (
        "Harsh Chandak is a professional whose portfolio website "
        "could not be loaded. Do not invent personal details. "
        "If information is unavailable, say so."
    )


@app.get("/")
def home():
    return {
        "message": "Portfolio Chatbot API is running",
        "status": "online"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/chat")
def chat(request: ChatRequest):
    question = request.question.strip()

    if not question:
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty."
        )

    try:
        portfolio_context = get_portfolio_context()

        completion = client.chat.completions.create(
            model=GROQ_MODEL,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are the personal portfolio assistant "
                        "for Harsh Chandak. Answer questions about "
                        "Harsh using only the portfolio information "
                        "provided below. Be friendly, professional, "
                        "and concise. Never invent experience, "
                        "skills, qualifications, or personal details. "
                        "If the answer is not available, say that "
                        "the portfolio does not provide that information."
                        "\n\nPORTFOLIO INFORMATION:\n"
                        + portfolio_context
                    )
                },
                {
                    "role": "user",
                    "content": question
                }
            ],
            temperature=0.5,
            max_completion_tokens=500,
        )

        answer = completion.choices[0].message.content

        return {
            "question": question,
            "answer": answer or "I couldn't generate a response."
        }

    except Exception as error:
        print(f"Groq API error: {error}")
        raise HTTPException(
            status_code=502,
            detail="The chatbot service is temporarily unavailable."
        )
