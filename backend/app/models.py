from sqlalchemy import Column, Integer, String, DateTime, Text, Boolean, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class Conference(Base):
    __tablename__ = "conferences"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(Text)
    start_date = Column(DateTime)
    end_date = Column(DateTime)
    location = Column(String)
    url = Column(String, unique=True)
    tags = Column(String)  # comma-separated
    is_predatory = Column(Boolean, default=False)

    favorites = relationship('Favorite', back_populates='conference')

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)

    favorites = relationship('Favorite', back_populates='user')

class Favorite(Base):
    __tablename__ = "favorites"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    conference_id = Column(Integer, ForeignKey('conferences.id'))

    user = relationship('User', back_populates='favorites')
    conference = relationship('Conference', back_populates='favorites')

class ParserLog(Base):
    __tablename__ = "parser_logs"

    id = Column(Integer, primary_key=True, index=True)
    created_at = Column(DateTime)
    status = Column(String)
    message = Column(Text)