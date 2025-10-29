from fastapi import FastAPI
import os
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from .db.utils import create_db_and_tables
from .router.endpoint import model_endpoint

app = FastAPI()


@app.on_event("startup")
def on_startup():
    create_db_and_tables()
app.include_router(model_endpoint, prefix="/api", tags=["Prediction"])