export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePassword = (password) => {
  return {
    isValid: password.length >= 8,
    message: password.length < 8 ? 'Password must be at least 8 characters long' : '',
  };
};

export const validateUsername = (username) => {
  return {
    isValid: username.length >= 3,
    message: username.length < 3 ? 'Username must be at least 3 characters long' : '',
  };
};

export const validateRecipeForm = (recipe) => {
  const errors = {};

  if (!recipe.title) {
    errors.title = 'Title is required';
  }

  if (!recipe.ingredients || recipe.ingredients.length === 0) {
    errors.ingredients = 'At least one ingredient is required';
  }

  if (!recipe.instructions || recipe.instructions.length === 0) {
    errors.instructions = 'At least one instruction is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};