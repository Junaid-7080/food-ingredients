import React from 'react';
import Button from '../Common/Button';
import '../../styles/recipes.css';

const RecipeDetail = ({ recipe, onClose }) => {
  if (!recipe) {
    return null;
  }

  return (
    <div className="recipe-detail">
      <div className="recipe-detail-header">
        <h2>{recipe.title}</h2>
        <Button className="close-btn" onClick={onClose}>
          ✕
        </Button>
      </div>

      {recipe.description && (
        <div className="recipe-description">
          <p>{recipe.description}</p>
        </div>
      )}

      <div className="recipe-ingredients">
        <h3>Ingredients</h3>
        <ul>
          {recipe.ingredients.map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
        </ul>
      </div>

      <div className="recipe-instructions">
        <h3>Instructions</h3>
        <ol>
          {recipe.instructions.map((instruction, index) => (
            <li key={index}>{instruction}</li>
          ))}
        </ol>
      </div>

      {recipe.owner && (
        <div className="recipe-footer">
          <p>Created by: {recipe.owner.username}</p>
        </div>
      )}
    </div>
  );
};

export default RecipeDetail;