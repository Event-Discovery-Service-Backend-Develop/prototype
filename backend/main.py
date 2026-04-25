from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine
from app.models import Base
from app.routers import conferences, auth

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Event Discovery Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine
from app.models import Base
from app.routers import conferences, auth

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Event Discovery Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api", tags=["auth"])
app.include_router(conferences.router, prefix="/api", tags=["conferences"])

@app.get("/")
def read_root():
    return {"message": "Event Discovery Service API"}


@app.get("/")
def read_root():
    return {"message": "Event Discovery Service API"}