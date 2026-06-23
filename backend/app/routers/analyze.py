from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.gemini_service import analyze_image_with_gemini
from app.services.history_service import save_analysis
from app.models.schemas import AnalysisResult

router = APIRouter(prefix="/api", tags=["analysis"])


@router.post("/analyze", response_model=AnalysisResult)
async def analyze_image(file: UploadFile = File(...)):
    """
    Accepts an image (upload or webcam capture), sends it to Gemini Vision
    for hazard/context/navigation analysis, stores the result in MongoDB,
    and returns the structured analysis.
    """
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image")

    image_bytes = await file.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Empty file")

    try:
        result = await analyze_image_with_gemini(image_bytes, file.content_type)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Gemini analysis failed: {str(e)}")

    await save_analysis(result)

    return result


@router.post("/upload")
async def upload_image(file: UploadFile = File(...)):
    """
    Generic image upload endpoint (alias for analyze, kept separate per spec
    so the frontend can use distinct flows for raw upload vs full analysis).
    """
    return await analyze_image(file)
