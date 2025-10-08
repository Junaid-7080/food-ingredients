from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.services import recipe_service
from app.models import recipe

router = APIRouter()

@router.get("/recipes/", response_model=List[recipe.Recipe])
def list_recipes(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    recipes = recipe_service.get_recipes(db, skip=skip, limit=limit)
    return recipes

@router.get("/recipes/{recipe_id}", response_model=recipe.Recipe)
def get_recipe(recipe_id: int, db: Session = Depends(get_db)):
    recipe = recipe_service.get_recipe_by_id(db, recipe_id)
    if recipe is None:
        raise HTTPException(status_code=404, detail="Recipe not found")
    return recipe

@router.post("/recipes/", response_model=recipe.Recipe)
def create_recipe(recipe_data: recipe.RecipeCreate, db: Session = Depends(get_db)):
    return recipe_service.create_new_recipe(db, recipe_data)
