# API Documentation

## Authentication Endpoints

### POST /auth/token
Get access token for authentication.

**Request Body:**
```json
{
    "username": "string",
    "password": "string"
}
```

**Response:**
```json
{
    "access_token": "string",
    "token_type": "bearer"
}
```

## Recipe Endpoints

### GET /recipes/
Get list of recipes.

**Query Parameters:**
- skip: int (default: 0)
- limit: int (default: 100)

### POST /recipes/
Create new recipe.

**Request Body:**
```json
{
    "title": "string",
    "description": "string",
    "ingredients": ["string"],
    "instructions": ["string"]
}
```