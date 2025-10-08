from fastapi import APIRouter, Depends
from app.services import qr_service

router = APIRouter()

@router.post("/qr/generate/")
def generate_qr(data: str):
    qr_code = qr_service.generate_qr_code(data)
    return {"qr_code": qr_code}