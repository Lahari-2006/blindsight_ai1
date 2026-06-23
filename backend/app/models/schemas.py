from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid


class Guidance(BaseModel):
    english: str = ""
    telugu: str = ""
    hindi: str = ""


class AnalysisResult(BaseModel):
    risk_level: str = "LOW"
    hazards: List[str] = []
    context: str = ""
    safe_direction: str = "FORWARD"
    guidance: Guidance = Guidance()


class AnalysisHistoryRecord(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    risk_level: str
    hazards: List[str]
    context: str
    safe_direction: str
    english_guidance: str
    telugu_guidance: str
    hindi_guidance: str


class AnalysisHistoryOut(AnalysisHistoryRecord):
    pass
