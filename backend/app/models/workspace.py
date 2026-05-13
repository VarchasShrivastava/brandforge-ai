from pydantic import BaseModel

class Workspace(BaseModel):
    name: str
    niche: str
    tone: str
    audience: str