import React, { createContext, useState } from 'react';

export const RecipeContext = createContext(null);

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [userRecipes, setUserRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const value = {
    recipes,
    setRecipes,
    userRecipes,
    setUserRecipes,
    selectedRecipe,
    setSelectedRecipe,
  };

  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
};