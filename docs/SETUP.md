# Setup Instructions

## Prerequisites
- Python 3.8+
- Node.js 14+
- PostgreSQL

## Backend Setup
1. Create virtual environment
```bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
.\venv\Scripts\activate  # Windows
```

2. Install dependencies
```bash
cd backend
pip install -r requirements.txt
```

3. Set up environment variables
Copy `.env.example` to `.env` and fill in the values.

## Frontend Setup
1. Install dependencies
```bash
cd frontend
npm install
```

2. Start development server
```bash
npm start
```