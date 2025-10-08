import React from 'react';
import RecipeCard from './RecipeCard';
import '../../styles/recipes.css';

const RecipeList = ({ recipes, onRecipeClick }) => {
  if (!recipes || recipes.length === 0) {
    return (
      <div className="recipe-list-empty">
        <p>No recipes found. Try different ingredients!</p>
      </div>
    );
  }

  return (
    <div className="recipe-list">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          onClick={() => onRecipeClick(recipe)}
        />
      ))}
    </div>
  );
};

export default RecipeList;