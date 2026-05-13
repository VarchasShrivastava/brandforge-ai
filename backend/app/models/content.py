from pydantic import BaseModel

class Content(BaseModel):
    brand: str
    platform: str
    tone: str
    generated_content: str