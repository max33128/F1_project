from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


from app.database import Base, engine
from app.routers.ml_router import router as ml_router

from app.models import driver
from app.models.race_result import RaceResult

from app.routers.driver_router import router as driver_router
from app.routers.openf1_router import router as openf1_router
from app.routers.comparison_router import router as comparison_router
from app.routers.standings_router import router as standings_router
from app.routers.paddock_router import router as paddock_router


Base.metadata.create_all(bind=engine)

app = FastAPI(title="F1 Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://127.0.0.1:5173",

    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(driver_router)

app.include_router(openf1_router)

app.include_router(comparison_router)

app.include_router(standings_router)

app.include_router(paddock_router)

app.include_router(ml_router)




@app.get("/")
def root():
    return {"message": "F1 Backend работает"}