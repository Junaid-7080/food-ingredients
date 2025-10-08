-- Sample users
INSERT INTO users (email, username, hashed_password, is_active) VALUES
('admin@example.com', 'admin', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY.HHAtZQKF.4.q', true),
('user@example.com', 'user', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY.HHAtZQKF.4.q', true);

-- Sample recipes
INSERT INTO recipes (title, description, ingredients, instructions, owner_id) VALUES
('Simple Pasta', 'A quick and easy pasta dish', 
ARRAY['pasta', 'olive oil', 'garlic', 'salt'], 
ARRAY['Boil pasta', 'Sauté garlic in oil', 'Mix everything', 'Season to taste'],
1),
('Basic Salad', 'Fresh garden salad', 
ARRAY['lettuce', 'tomatoes', 'cucumber', 'olive oil', 'vinegar'], 
ARRAY['Wash vegetables', 'Cut vegetables', 'Mix in bowl', 'Add dressing'],
2);