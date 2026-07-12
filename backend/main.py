from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware

from database import engine

from models import Base

from routes import auth_routes
from routes import student_routes
from routes import mentor_routes



# Create DB tables
Base.metadata.create_all(
    bind=engine
)

app = FastAPI()


# CORS
app.add_middleware(
    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# Include routers
app.include_router(
    auth_routes.router
)

app.include_router(
    student_routes.router
)

app.include_router(
    mentor_routes.router
)



@app.get("/")
def home():

    return {
        "message":
        "Attendance API running"
    }