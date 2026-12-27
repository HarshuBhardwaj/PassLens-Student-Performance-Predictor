from fastapi import FastAPI, HTTPException
from schemas import Student
from predict import predict_student
import logging
from fastapi.staticfiles import StaticFiles
from pathlib import Path

app = FastAPI(title="Student Performance Predictor")

logger = logging.getLogger(__name__)


@app.get("/")
def home():

    return {
        "message": "Student Performance Predictor API"
    }


@app.post("/predict")
def predict(student: Student):

    try:

        result = predict_student(student)

        return {
            "status": "success",
            "prediction": result
        }

    except Exception as e:

        logger.exception("Prediction failed")

        raise HTTPException(
            status_code=500,
            detail="An error occurred during prediction"
        )


# Frontend Integration

BASE_DIR = Path(__file__).resolve().parent

app.mount(
    "/dashboard",
    StaticFiles(
        directory=BASE_DIR / "frontend",
        html=True
    ),
    name="dashboard"
)