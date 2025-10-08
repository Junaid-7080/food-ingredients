from typing import List
from sqlalchemy.orm import Session
from app.database import crud, models
from app.models import recipe

def search_recipes_by_ingredients(db: Session, ingredients: List[str], skip: int = 0, limit: int = 100):
    return db.query(models.Recipe).filter(models.Recipe.ingredients.overlap(ingredients)).offset(skip).limit(limit).all()

def get_recipe_by_id(db: Session, recipe_id: int):
    return crud.get_recipe(db, recipe_id)

def create_new_recipe(db: Session, recipe_data: recipe.RecipeCreate, user_id: int):
    return crud.create_recipe(db, recipe_data, user_id)
