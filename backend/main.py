
import os
import logging
from functools import lru_cache
from pathlib import Path

import requests
from bs4 import BeautifulSoup
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from groq import Groq
from pydantic import BaseModel, Field


# --------------------------------------------------
# LOGGING CONFIGURATION
# --------------------------------------------------

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


# --------------------------------------------------
# ENVIRONMENT CONFIGURATION
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent

# Load .env for local development.
# Vercel uses environment variables configured in its dashboard.
load_dotenv(BASE_DIR / ".env")

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GROQ_MODEL = os.getenv(
    "GROQ_MODEL",
    "openai/gpt-oss-120b"
)

if not GROQ_API_KEY:
    logger.critical("GROQ_API_KEY environment variable is missing.")
    raise RuntimeError("GROQ_API_KEY environment variable is missing.")

client = Groq(
    api_key=GROQ_API_KEY,
    timeout=30.0,
    max_retries=1
)


# --------------------------------------------------
# PORTFOLIO CONFIGURATION
# --------------------------------------------------

PORTFOLIO_URL = "https://harshchandak.vercel.app/"


# --------------------------------------------------
# FASTAPI APPLICATION
# --------------------------------------------------

app = FastAPI(
    title="Harsh Chandak Portfolio Chatbot API",
    description="AI-powered portfolio chatbot using Groq.",
    version="1.1.0"
)


# --------------------------------------------------
# CORS CONFIGURATION
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://harshchandak.vercel.app",
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)


# --------------------------------------------------
# REQUEST MODEL
# --------------------------------------------------

class ChatRequest(BaseModel):
    question: str = Field(
        min_length=1,
        max_length=2000
    )


# --------------------------------------------------
# PORTFOLIO CONTEXT FETCHING
# --------------------------------------------------

@lru_cache(maxsize=1)
def get_portfolio_context():
    """
    Fetch portfolio website content once
    and cache it for the current process.
    """

    try:
        logger.info("Fetching portfolio website content...")

        response = requests.get(
            PORTFOLIO_URL,
            timeout=15,
            headers={
                "User-Agent": "PortfolioChatbot/1.0"
            }
        )

        response.raise_for_status()

        soup = BeautifulSoup(
            response.text,
            "html.parser"
        )

        # Remove unnecessary HTML elements.
        for tag in soup([
            "script",
            "style",
            "noscript",
            "svg",
            "iframe",
            "nav",
            "footer"
        ]):
            tag.decompose()

        main_content = (
            soup.find("main")
            or soup.body
            or soup
        )

        content = main_content.get_text(
            separator=" ",
            strip=True
        )

        if content:
            logger.info(
                "Portfolio content loaded successfully. Characters: %s",
                len(content)
            )

            return content[:15000]

        logger.warning(
            "Portfolio website returned empty content."
        )

    except Exception as error:
        logger.exception(
            "Portfolio context fetching failed. Error type: %s",
            type(error).__name__
        )

    # Fallback to local knowledge base.
    knowledge_file = BASE_DIR / "knowledge_base.txt"

    if knowledge_file.exists():
        try:
            logger.info("Loading local knowledge_base.txt")

            return knowledge_file.read_text(
                encoding="utf-8"
            )[:15000]

        except Exception:
            logger.exception(
                "Failed to read knowledge_base.txt"
            )

    logger.warning(
        "No portfolio context available. Using fallback response."
    )

    return (
        "Harsh Chandak is a professional whose portfolio "
        "website information could not be loaded. "
        "Do not invent personal details. "
        "If information is unavailable, say so."
    )


# --------------------------------------------------
# ROOT ENDPOINT
# --------------------------------------------------

@app.get("/")
def home():
    return {
        "message": "Portfolio Chatbot API is running",
        "status": "online",
        "version": "1.1.0"
    }


# --------------------------------------------------
# HEALTH CHECK ENDPOINT
# --------------------------------------------------

@app.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "portfolio-chatbot-api"
    }


# --------------------------------------------------
# CHAT ENDPOINT
# --------------------------------------------------

@app.post("/chat")
def chat(request: ChatRequest):

    question = request.question.strip()

    if not question:
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty."
        )

    logger.info(
        "Received chatbot request. Question length: %s",
        len(question)
    )

    # ----------------------------------------------
    # STEP 1: FETCH PORTFOLIO CONTEXT
    # ----------------------------------------------

    try:
        portfolio_context = get_portfolio_context()

        logger.info(
            "Portfolio context prepared successfully."
        )

    except Exception as error:

        logger.exception(
            "Context processing failed. Error type: %s",
            type(error).__name__
        )

        raise HTTPException(
            status_code=500,
            detail="Unable to load portfolio information."
        )

    # ----------------------------------------------
    # STEP 2: CALL GROQ API
    # ----------------------------------------------

    try:

        logger.info(
            "Sending request to Groq. Model: %s",
            GROQ_MODEL
        )

        completion = client.chat.completions.create(
            model=GROQ_MODEL,

            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are the personal portfolio assistant "
                        "for Harsh Chandak. "

                        "Answer questions about Harsh using only "
                        "the portfolio information provided below. "

                        "Be friendly, professional, and concise. "

                        "Never invent experience, skills, "
                        "qualifications, achievements, or personal "
                        "details. "

                        "If the answer is not available, clearly "
                        "say that the portfolio does not provide "
                        "that information. "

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
            max_completion_tokens=500
        )

        answer = completion.choices[0].message.content

        logger.info(
            "Groq response received successfully."
        )

        return {
            "question": question,
            "answer": answer or "I couldn't generate a response."
        }

    # ----------------------------------------------
    # STEP 3: ERROR HANDLING
    # ----------------------------------------------

    except Exception as error:

        logger.exception(
            "Groq API request failed. Error type: %s",
            type(error).__name__
        )

        raise HTTPException(
            status_code=502,
            detail="The chatbot service is temporarily unavailable."
        )


# --------------------------------------------------
# END OF APPLICATION
# --------------------------------------------------
