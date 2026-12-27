from pydantic import BaseModel, Field
from typing import Literal

class Student(BaseModel):

    attendance_percentage: float = Field(ge=0, le=100)
    weekly_study_hours: float = Field(ge=0, le=168)
    previous_exam_score: float = Field(ge=0, le=100)
    assignment_completion_percentage: float = Field(ge=0, le=100)
    quiz_average_score: float = Field(ge=0, le=100)
    practice_tests_completed: int = Field(ge=0)

    revision_frequency: Literal["Rarely", "Weekly", "Daily"]
    class_participation: Literal["Low", "Moderate", "High"]
    help_seeking: Literal["Never", "Sometimes", "Regularly"]
    study_method: Literal["Mixed", "Notes", "Practice Questions"]