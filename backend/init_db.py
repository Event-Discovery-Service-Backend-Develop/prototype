from app.database import engine, SessionLocal
from app.models import Base

# Create tables
Base.metadata.create_all(bind=engine)

# Test connection
db = SessionLocal()
db.close()