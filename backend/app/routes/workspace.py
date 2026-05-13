from fastapi import APIRouter
from app.models.workspace import Workspace
from app.database.mongodb import db

router = APIRouter()

@router.post("/workspace")
def create_workspace(workspace: Workspace):
    try:
        db.workspaces.insert_one(workspace.dict())
        return {"message": "Workspace created"}
    
    except Exception as e:
        return {"error": str(e)}

@router.get("/workspaces")
def get_workspaces():
    try:
        workspaces = list(db.workspaces.find({}, {"_id": 0}))
        return workspaces
    
    except Exception as e:
        return {"error": str(e)}