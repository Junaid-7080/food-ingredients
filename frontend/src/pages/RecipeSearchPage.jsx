import React, { useState } from 'react';
import IngredientSelector from '../components/Recipe/IngredientSelector';
import RecipeList from '../components/Recipe/RecipeList';
import RecipeDetail from '../components/Recipe/RecipeDetail';
import Modal from '../components/Common/Modal';
import { useRecipes } from '../hooks/useRecipes';

const RecipeSearchPage = () => {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const { searchRecipes, loading, recipes } = useRecipes();

  const handleIngredientsSelected = async (ingredients) => {
    await searchRecipes(ingredients);
  };

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  return (
    <div className="page recipe-search-page">
      <h1>Find Recipes</h1>
      
      <IngredientSelector onIngredientsSelected={handleIngredientsSelected} />
      
      {loading ? (
        <div className="loading">Searching recipes...</div>
      ) : (
        <RecipeList recipes={recipes} onRecipeClick={handleRecipeClick} />
      )}

      <Modal
        isOpen={!!selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
        title={selectedRecipe?.title || ''}
      >
        <RecipeDetail recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      </Modal>
    </div>
  );
};

export default RecipeSearchPage;