from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_, func
from typing import List, Optional
from datetime import datetime
from ..database import get_db
from ..models import Conference, User, Favorite, ParserLog
from ..schemas import ConferenceSchema, UserProfile, ParserLogSchema
from ..scrapers.scraper import scrape_wikicfp
from .auth import get_current_user

router = APIRouter()

@router.get("/profile", response_model=UserProfile)
def profile(db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    user = db.query(User).filter(User.username == current_user).first()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return {"email": user.username, "is_staff": user.username == 'admin'}

@router.get("/conferences", response_model=List[ConferenceSchema])
def get_conferences(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    search: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: str = Depends(get_current_user)
):
    query = db.query(Conference)
    if search:
        query = query.filter(
            or_(
                Conference.title.ilike(f"%{search}%"),
                Conference.description.ilike(f"%{search}%"),
                Conference.tags.ilike(f"%{search}%")
            )
        )
    conferences = query.offset(skip).limit(limit).all()
    return conferences

@router.get("/conferences/{conference_id}", response_model=ConferenceSchema)
def get_conference(conference_id: int, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    conference = db.query(Conference).filter(Conference.id == conference_id).first()
    if not conference:
        raise HTTPException(status_code=404, detail="Conference not found")
    return conference

@router.get("/favorites", response_model=List[ConferenceSchema])
def list_favorites(db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    user = db.query(User).filter(User.username == current_user).first()
    favorites = db.query(Conference).join(Favorite).filter(Favorite.user_id == user.id).all()
    return favorites

@router.post("/favorites/{conference_id}")
def add_favorite(conference_id: int, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    user = db.query(User).filter(User.username == current_user).first()
    conference = db.query(Conference).filter(Conference.id == conference_id).first()
    if not conference:
        raise HTTPException(status_code=404, detail="Conference not found")
    existing = db.query(Favorite).filter(Favorite.user_id == user.id, Favorite.conference_id == conference.id).first()
    if existing:
        return {"message": "Already favorited"}
    favorite = Favorite(user_id=user.id, conference_id=conference.id)
    db.add(favorite)
    db.commit()
    return {"message": "Favorite saved"}

@router.delete("/favorites/{conference_id}")
def remove_favorite(conference_id: int, db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    user = db.query(User).filter(User.username == current_user).first()
    favorite = db.query(Favorite).filter(Favorite.user_id == user.id, Favorite.conference_id == conference_id).first()
    if not favorite:
        raise HTTPException(status_code=404, detail="Favorite not found")
    db.delete(favorite)
    db.commit()
    return {"message": "Favorite removed"}

@router.post("/parser/trigger")
def parser_trigger(db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    scrape_wikicfp()
    log = ParserLog(created_at=datetime.utcnow(), status="completed", message="Parser trigger executed.")
    db.add(log)
    db.commit()
    return {"message": "Parser triggered"}

@router.get("/parser/logs", response_model=List[ParserLogSchema])
def parser_logs(db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    return db.query(ParserLog).order_by(ParserLog.created_at.desc()).limit(20).all()

@router.get("/metrics/summary")
def metrics_summary(db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    total_conferences = db.query(func.count(Conference.id)).scalar()
    total_users = db.query(func.count(User.id)).scalar()
    total_favorites = db.query(func.count(Favorite.id)).scalar()
    total_logs = db.query(func.count(ParserLog.id)).scalar()
    return {
        "total_conferences": total_conferences,
        "total_users": total_users,
        "total_favorites": total_favorites,
        "total_logs": total_logs,
    }

@router.post("/scrape")
def scrape(db: Session = Depends(get_db), current_user: str = Depends(get_current_user)):
    scrape_wikicfp()
    return {"message": "Scraping completed"}
