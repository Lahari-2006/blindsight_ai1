import json
import re
import base64
import google.generativeai as genai
from app.config import settings
from app.models.schemas import AnalysisResult, Guidance

GEMINI_PROMPT = """You are BlindSight AI.

You are assisting visually impaired users.

Analyze the image and return ONLY valid JSON.

{
"risk_level": "",
"hazards": [],
"context": "",
"safe_direction": "",
"guidance": {
"english": "",
"telugu": "",
"hindi": ""
}
}

Rules:

* Focus only on navigation-related hazards.
* Ignore decorative details.
* Prioritize safety.
* Keep guidance concise.
* Return valid JSON only.
* No markdown.
* No explanation outside JSON.
"""

genai.configure(api_key=settings.GEMINI_API_KEY)


def _extract_json(text: str) -> dict:
    """Strip markdown fences / stray text and parse JSON safely."""
    cleaned = text.strip()
    cleaned = re.sub(r"^```json\s*|^```\s*|```$", "", cleaned, flags=re.MULTILINE).strip()
    match = re.search(r"\{.*\}", cleaned, re.DOTALL)
    if match:
        cleaned = match.group(0)
    return json.loads(cleaned)


async def analyze_image_with_gemini(image_bytes: bytes, mime_type: str = "image/jpeg") -> AnalysisResult:
    model = genai.GenerativeModel(settings.GEMINI_MODEL)

    image_part = {
        "mime_type": mime_type,
        "data": image_bytes,
    }

    response = model.generate_content(
        [GEMINI_PROMPT, image_part],
        generation_config={"temperature": 0.2},
    )

    raw_text = response.text or "{}"

    try:
        data = _extract_json(raw_text)
    except Exception:
        # Fallback safe response if Gemini returns malformed output
        data = {
            "risk_level": "MEDIUM",
            "hazards": [],
            "context": "Unable to fully analyze the scene. Please proceed with caution.",
            "safe_direction": "STOP",
            "guidance": {
                "english": "Could not analyze the scene clearly. Please stop and ask for assistance.",
                "telugu": "దృశ్యం స్పష్టంగా విశ్లేషించలేకపోయాము. దయచేసి ఆపి సహాయం కోరండి.",
                "hindi": "दृश्य का स्पष्ट विश्लेषण नहीं हो सका। कृपया रुकें और सहायता लें।",
            },
        }

    guidance = data.get("guidance", {}) or {}

    return AnalysisResult(
        risk_level=data.get("risk_level", "LOW") or "LOW",
        hazards=data.get("hazards", []) or [],
        context=data.get("context", "") or "",
        safe_direction=data.get("safe_direction", "FORWARD") or "FORWARD",
        guidance=Guidance(
            english=guidance.get("english", ""),
            telugu=guidance.get("telugu", ""),
            hindi=guidance.get("hindi", ""),
        ),
    )
