import api from './api';

export const searchRecipes = async (ingredients) => {
  const response = await api.get('/recipes/search', {
    params: { ingredients: ingredients.join(',') }
  });
  return response.data;
};

export const getRecipeById = async (id) => {
  const response = await api.get(`/recipes/${id}`);
  return response.data;
};

export const createRecipe = async (recipeData) => {
  const response = await api.post('/recipes', recipeData);
  return response.data;
};

export const updateRecipe = async (id, recipeData) => {
  const response = await api.put(`/recipes/${id}`, recipeData);
  return response.data;
};

export const deleteRecipe = async (id) => {
  const response = await api.delete(`/recipes/${id}`);
  return response.data;
};

export const getUserRecipes = async () => {
  const response = await api.get('/recipes/user');
  return response.data;
};