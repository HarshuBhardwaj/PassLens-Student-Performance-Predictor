import joblib
import pandas as pd
from pathlib import Path
from schemas import Student

BASE_DIR = Path(__file__).resolve().parent

model = joblib.load(
    BASE_DIR / "student_model_compressed.joblib"
)

feature_columns = joblib.load(
    BASE_DIR / "feature_columns.joblib"
)
def predict_student(student: Student):

    revision_map = {
        "Rarely": 0,
        "Weekly": 1,
        "Daily": 2
    }

    participation_map = {
        "Low": 0,
        "Moderate": 1,
        "High": 2
    }

    help_map = {
        "Never": 0,
        "Sometimes": 1,
        "Regularly": 2
    }

    data = pd.DataFrame([{
        "attendance_percentage": student.attendance_percentage,
        "weekly_study_hours": student.weekly_study_hours,
        "previous_exam_score": student.previous_exam_score,
        "assignment_completion_percentage": student.assignment_completion_percentage,
        "quiz_average_score": student.quiz_average_score,
        "practice_tests_completed": student.practice_tests_completed,

        "revision_frequency": revision_map[student.revision_frequency],

        "class_participation": participation_map[student.class_participation],

        "help_seeking": help_map[student.help_seeking],

        "study_method_Mixed": int(student.study_method == "Mixed"),

        "study_method_Notes": int(student.study_method == "Notes"),

        "study_method_Practice Questions": int(
            student.study_method == "Practice Questions"
        )
    }])

    data = data[feature_columns]

    probability = model.predict_proba(data)[0]

    prediction = model.predict(data)[0]

    return {
        "pass_probability": round(float(probability[1]) * 100, 2),
        "fail_probability": round(float(probability[0]) * 100, 2),
        "predicted_result": "Pass" if prediction == 1 else "Fail"
    }