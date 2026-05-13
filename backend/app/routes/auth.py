from fastapi import APIRouter
from pydantic import BaseModel

from jose import jwt

router = APIRouter()

SECRET_KEY = "brandforge-secret"

class User(BaseModel):
    email: str
    password: str

@router.post("/signup")
def signup(user: User):

    return {
        "message": "Signup successful"
    }

@router.post("/login")
def login(user: User):

    token = jwt.encode(
        {"email": user.email},
        SECRET_KEY,
        algorithm="HS256"
    )

    return {
        "token": token
    }