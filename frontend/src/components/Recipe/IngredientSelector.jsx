import React, { useState } from 'react';
import Button from '../Common/Button';
import '../../styles/recipes.css';

const IngredientSelector = ({ onIngredientsSelected }) => {
  const [ingredients, setIngredients] = useState([]);
  const [newIngredient, setNewIngredient] = useState('');

  const handleAddIngredient = () => {
    if (newIngredient.trim()) {
      setIngredients([...ingredients, newIngredient.trim()]);
      setNewIngredient('');
    }
  };

  const handleRemoveIngredient = (index) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    onIngredientsSelected(ingredients);
  };

  return (
    <div className="ingredient-selector">
      <h3>Select Ingredients</h3>
      <div className="ingredient-input">
        <input
          type="text"
          value={newIngredient}
          onChange={(e) => setNewIngredient(e.target.value)}
          placeholder="Enter an ingredient"
        />
        <Button onClick={handleAddIngredient}>Add</Button>
      </div>

      <ul className="ingredient-list">
        {ingredients.map((ingredient, index) => (
          <li key={index}>
            {ingredient}
            <Button
              className="remove-btn"
              onClick={() => handleRemoveIngredient(index)}
            >
              ✕
            </Button>
          </li>
        ))}
      </ul>

      {ingredients.length > 0 && (
        <Button onClick={handleSubmit}>Find Recipes</Button>
      )}
    </div>
  );
};

export default IngredientSelector;