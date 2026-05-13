from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.humanize import router as humanize_router

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(humanize_router)

@app.get("/")
def home():
    return {"message": "Backend running"}