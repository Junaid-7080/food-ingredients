import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import RecipeList from '../../src/components/Recipe/RecipeList';
import RecipeDetail from '../../src/components/Recipe/RecipeDetail';

test('renders recipe list', () => {
  const recipes = [
    { id: 1, title: 'Recipe 1', description: 'Description 1' },
    { id: 2, title: 'Recipe 2', description: 'Description 2' },
  ];
  
  render(<RecipeList recipes={recipes} />);
  expect(screen.getByText(/Recipe 1/i)).toBeInTheDocument();
  expect(screen.getByText(/Recipe 2/i)).toBeInTheDocument();
});

test('renders recipe detail', () => {
  const recipe = {
    id: 1,
    title: 'Test Recipe',
    description: 'Test Description',
    ingredients: ['Ingredient 1', 'Ingredient 2'],
    instructions: ['Step 1', 'Step 2'],
  };
  
  render(<RecipeDetail recipe={recipe} />);
  expect(screen.getByText(/Test Recipe/i)).toBeInTheDocument();
  expect(screen.getByText(/Test Description/i)).toBeInTheDocument();
});