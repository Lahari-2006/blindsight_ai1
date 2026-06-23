from typing import List, Optional
from app.database.mongodb import get_collection
from app.models.schemas import AnalysisResult, AnalysisHistoryRecord

COLLECTION_NAME = "analysis_history"


async def save_analysis(result: AnalysisResult) -> AnalysisHistoryRecord:
    record = AnalysisHistoryRecord(
        risk_level=result.risk_level,
        hazards=result.hazards,
        context=result.context,
        safe_direction=result.safe_direction,
        english_guidance=result.guidance.english,
        telugu_guidance=result.guidance.telugu,
        hindi_guidance=result.guidance.hindi,
    )
    collection = get_collection(COLLECTION_NAME)
    doc = record.model_dump()
    await collection.insert_one(doc)
    return record


async def get_all_history(limit: int = 50) -> List[dict]:
    collection = get_collection(COLLECTION_NAME)
    cursor = collection.find().sort("timestamp", -1).limit(limit)
    results = []
    async for doc in cursor:
        doc.pop("_id", None)
        results.append(doc)
    return results


async def get_history_by_id(record_id: str) -> Optional[dict]:
    collection = get_collection(COLLECTION_NAME)
    doc = await collection.find_one({"id": record_id})
    if doc:
        doc.pop("_id", None)
    return doc


async def delete_history_by_id(record_id: str) -> bool:
    collection = get_collection(COLLECTION_NAME)
    result = await collection.delete_one({"id": record_id})
    return result.deleted_count > 0
