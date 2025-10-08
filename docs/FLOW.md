# Application Flow

## User Authentication Flow
1. User scans QR code or enters credentials
2. Backend validates credentials
3. Returns JWT token
4. Frontend stores token for subsequent requests

## Recipe Search Flow
1. User selects ingredients
2. Frontend sends ingredients to backend
3. Backend searches database for matching recipes
4. Returns matching recipes to frontend
5. Frontend displays results

## Recipe Creation Flow
1. User inputs recipe details
2. Frontend validates input
3. Sends data to backend
4. Backend creates recipe in database
5. Returns confirmation to frontend