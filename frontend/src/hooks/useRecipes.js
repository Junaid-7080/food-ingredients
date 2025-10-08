import { useState, useCallback } from 'react';
import { useContext } from 'react';
import { RecipeContext } from '../context/RecipeContext';
import * as recipeService from '../services/recipeService';

export const useRecipes = () => {
  const context = useContext(RecipeContext);
  if (!context) {
    throw new Error('useRecipes must be used within a RecipeProvider');
  }

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchRecipes = useCallback(async (ingredients) => {
    try {
      setLoading(true);
      setError(null);
      const recipes = await recipeService.searchRecipes(ingredients);
      context.setRecipes(recipes);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [context]);

  const getUserRecipes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const recipes = await recipeService.getUserRecipes();
      context.setUserRecipes(recipes);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [context]);

  return {
    ...context,
    loading,
    error,
    searchRecipes,
    getUserRecipes,
  };
};