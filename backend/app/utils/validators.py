from pydantic import BaseModel, EmailStr, validator
from typing import List

def validate_password(password: str) -> str:
    if len(password) < 8:
        raise ValueError("Password must be at least 8 characters long")
    return password

def validate_ingredients(ingredients: List[str]) -> List[str]:
    if not ingredients:
        raise ValueError("At least one ingredient must be provided")
    return ingredients