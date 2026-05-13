from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.workspace import router as workspace_router
from app.routes.ai import router as ai_router
from app.routes.auth import router as auth_router

app = FastAPI()

origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(workspace_router)
app.include_router(ai_router)
app.include_router(auth_router)

@app.get("/")
def root():
    return {
        "message": "BrandForge API Running"
    }