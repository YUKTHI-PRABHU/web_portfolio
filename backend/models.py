from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List

class ContactMessageCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: str = Field(..., min_length=5, max_length=150)
    subject: Optional[str] = Field(default="Portfolio Inquiry", max_length=200)
    message: str = Field(..., min_length=5, max_length=3000)

class ContactMessageResponse(BaseModel):
    status: str
    message: str
    id: Optional[int] = None

class SkillItem(BaseModel):
    name: str
    level: int
    category: str
    icon: Optional[str] = None

class ProjectItem(BaseModel):
    id: str
    title: str
    category: str
    tagline: str
    description: str
    image: str
    tags: List[str]
    liveUrl: Optional[str] = None
    githubUrl: Optional[str] = None
    featured: bool = True
    highlights: List[str] = []

class ExperienceItem(BaseModel):
    role: str
    company: str
    period: str
    location: str
    description: str
    achievements: List[str] = []
    technologies: List[str] = []

class ProfileData(BaseModel):
    name: str
    title: str
    subtitles: List[str]
    bio: str
    location: str
    email: str
    availability: str
    socialLinks: dict
    stats: List[dict]
