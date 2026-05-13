import os
import requests
import base64

from fastapi import APIRouter
from pydantic import BaseModel

from app.services.gemini_service import generate_content

router = APIRouter()

class ContentRequest(BaseModel):
    brand: str
    platform: str
    tone: str

@router.post("/generate")
def generate(request: ContentRequest):

    prompt = f"""
    You are an expert social media strategist.

    Brand: {request.brand}
    Platform: {request.platform}
    Tone: {request.tone}

    Generate:
    1 engaging social media post
    5 hashtags
    1 CTA
    """

    result = generate_content(prompt)

    return {
        "generated_content": result
    }

@router.get("/generate-image")
def generate_image(prompt: str):

    API_URL = (
        "https://api-inference.huggingface.co/models/"
        "stabilityai/stable-diffusion-2"
    )

    headers = {
        "Authorization": f"Bearer {os.getenv('HF_API_KEY')}"
    }

    payload = {
        "inputs": prompt
    }

    response = requests.post(
        API_URL,
        headers=headers,
        json=payload
    )

    if response.status_code == 200:

        image_bytes = response.content

        encoded = base64.b64encode(
            image_bytes
        ).decode("utf-8")

        image_url = (
            f"data:image/png;base64,{encoded}"
        )

    else:

        formatted_prompt = (
            prompt.replace(" ", "+")
        )

        image_url = (
            f"https://placehold.co/600x600/png?text={formatted_prompt}"
        )

    return {
        "image_url": image_url
    }