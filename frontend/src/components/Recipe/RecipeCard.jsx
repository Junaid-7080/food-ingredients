import React from 'react';
import '../../styles/recipes.css';

const RecipeCard = ({ recipe, onClick }) => {
  return (
    <div className="recipe-card" onClick={onClick}>
      <h3>{recipe.title}</h3>
      {recipe.description && (
        <p className="recipe-description">{recipe.description}</p>
      )}
      <div className="recipe-ingredients">
        <h4>Ingredients:</h4>
        <ul>
          {recipe.ingredients.slice(0, 3).map((ingredient, index) => (
            <li key={index}>{ingredient}</li>
          ))}
          {recipe.ingredients.length > 3 && (
            <li>+{recipe.ingredients.length - 3} more...</li>
          )}
        </ul>
      </div>
      <div className="recipe-footer">
        <span className="recipe-info">
          {recipe.instructions.length} steps
        </span>
      </div>
    </div>
  );
};

export default RecipeCard;