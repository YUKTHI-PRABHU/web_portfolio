import os
from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from models import ContactMessageCreate, ContactMessageResponse
from database import init_db, save_message, get_messages
from data import PORTFOLIO_DATA

app = FastAPI(
    title="Yukthi Portfolio API",
    description="Backend API powering the modern React Portfolio website",
    version="1.0.0"
)

# Enable CORS for frontend development and production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust for production domains
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    init_db()

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "Yukthi Portfolio API",
        "version": "1.0.0",
        "docs_url": "/docs",
        "endpoints": [
            "/api/health",
            "/api/profile",
            "/api/skills",
            "/api/projects",
            "/api/experience",
            "/api/services",
            "/api/contact"
        ]
    }

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "backend": "Python / FastAPI",
        "database": "SQLite (Connected)"
    }

@app.get("/api/profile")
def get_profile():
    return PORTFOLIO_DATA["profile"]

@app.get("/api/skills")
def get_skills():
    return PORTFOLIO_DATA["skills"]

@app.get("/api/projects")
def get_projects(category: str = None):
    projects = PORTFOLIO_DATA["projects"]
    if category and category.lower() != "all":
        projects = [p for p in projects if category.lower() in p["category"].lower()]
    return projects

@app.get("/api/experience")
def get_experience():
    return {
        "experience": PORTFOLIO_DATA["experience"],
        "education": PORTFOLIO_DATA["education"]
    }

@app.get("/api/services")
def get_services():
    return PORTFOLIO_DATA["services"]

@app.get("/api/full-portfolio")
def get_full_portfolio():
    return PORTFOLIO_DATA

@app.post("/api/contact", response_model=ContactMessageResponse, status_code=status.HTTP_201_CREATED)
def submit_contact(msg: ContactMessageCreate):
    try:
        msg_id = save_message(
            name=msg.name.strip(),
            email=msg.email.strip(),
            subject=msg.subject.strip() if msg.subject else "Portfolio Inquiry",
            message=msg.message.strip()
        )
        return ContactMessageResponse(
            status="success",
            message="Thank you! Your message has been received successfully. I'll get back to you shortly.",
            id=msg_id
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to submit message: {str(e)}"
        )

@app.get("/api/messages")
def list_messages(limit: int = 50):
    """Retrieve submitted contact messages from SQLite database"""
    return {
        "count": len(get_messages(limit)),
        "messages": get_messages(limit)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
