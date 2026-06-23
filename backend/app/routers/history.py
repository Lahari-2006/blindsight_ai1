from fastapi import APIRouter, HTTPException
from app.services.history_service import get_all_history, get_history_by_id, delete_history_by_id

router = APIRouter(prefix="/api", tags=["history"])


@router.get("/history")
async def list_history():
    return await get_all_history()


@router.get("/history/{record_id}")
async def get_history(record_id: str):
    doc = await get_history_by_id(record_id)
    if not doc:
        raise HTTPException(status_code=404, detail="Analysis record not found")
    return doc


@router.delete("/history/{record_id}")
async def delete_history(record_id: str):
    deleted = await delete_history_by_id(record_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Analysis record not found")
    return {"message": "Record deleted successfully", "id": record_id}
