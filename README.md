# CartWise

CartWise is an AI-powered product discovery and shopping assistant that helps users search, compare, and understand products through natural language conversations.

## Current Progress

- FastAPI backend initialized
- CORS configured
- Health-check endpoint created
- Swagger API documentation enabled
- Initial project structure prepared

## Planned Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS

### Backend
- FastAPI
- Python
- SQLAlchemy

### AI
- LangChain
- Groq API
- Llama
- ChromaDB

## Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload