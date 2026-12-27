# PassLens | Student Performance Predictor

An end-to-end Machine Learning application designed to estimate a student's probability of passing or failing an examination based on academic performance, study habits, and learning behaviour.

PassLens integrates Machine Learning, statistical analysis, hyperparameter optimization, ensemble learning, a FastAPI backend, and an interactive web dashboard to demonstrate a complete ML application development workflow.

## Key Features

- Student pass/fail probability prediction
- Data preprocessing and Exploratory Data Analysis (EDA)
- Statistical feature selection using Correlation and Chi-Square Test
- Hyperparameter optimization using RandomizedSearchCV
- Logistic Regression and Random Forest Classification
- Soft Voting Ensemble Learning
- Probability calibration and model evaluation
- FastAPI REST API integration
- Pydantic-based input validation
- Exception handling and error logging
- Responsive web interface using HTML, CSS, and JavaScript
- Model serialization and compression using Joblib

## Technology Stack

| Category | Technologies |
|----------|-------------|
| Programming Language | Python |
| Data Processing | Pandas, NumPy |
| Statistical Analysis | SciPy |
| Data Visualization | Matplotlib, Seaborn |
| Machine Learning | Scikit-learn |
| Hyperparameter Tuning | RandomizedSearchCV |
| Ensemble Learning | Random Forest, Voting Classifier |
| Backend | FastAPI |
| Data Validation | Pydantic |
| Frontend | HTML5, CSS3, JavaScript |
| Model Serialization | Joblib |
| Version Control | GitHub |

## Dataset Overview

The project uses a synthetically generated student performance dataset containing 5,000 records and 14 initial columns.

The original dataset includes intentionally introduced missing values, duplicate records, invalid numerical values, and candidate features for demonstrating realistic data preprocessing and feature selection.

### Input Features

| Feature | Description |
|---------|-------------|
| Attendance Percentage | Student's attendance percentage |
| Weekly Study Hours | Hours spent studying per week |
| Previous Exam Score | Previous examination performance |
| Assignment Completion | Percentage of assignments completed |
| Quiz Average Score | Average quiz performance |
| Practice Tests Completed | Number of completed practice tests |
| Revision Frequency | Frequency of revision |
| Class Participation | Level of classroom participation |
| Help Seeking | Frequency of seeking academic help |
| Study Method | Preferred study technique |

### Target Variable

- `0` — Fail
- `1` — Pass

The model estimates the probability of both outcomes using binary classification.

## Machine Learning Workflow

```mermaid
flowchart TD
    A[Dataset Collection] --> B[Data Cleaning]
    B --> C[Missing Value Handling]
    C --> D[Outlier Detection]
    D --> E[Exploratory Data Analysis]
    E --> F[Statistical Feature Selection]
    F --> G[Categorical Encoding]
    G --> H[Train-Test Split]
    H --> I[Feature Scaling]
    I --> J[Model Training]
    J --> K[Hyperparameter Optimization]
    K --> L[Ensemble Learning]
    L --> M[Model Evaluation]
    M --> N[Probability Calibration Analysis]
    N --> O[Model Serialization]
    O --> P[FastAPI Integration]
    P --> Q[Interactive Web Application]
```

## Data Preprocessing

The preprocessing workflow includes:

- Identification and removal of duplicate records
- Handling invalid numerical values
- Missing value imputation
- Outlier detection using the Interquartile Range (IQR) method
- Univariate and bivariate analysis
- Numerical feature correlation analysis
- Chi-Square Test for categorical feature selection
- Ordinal Encoding
- One-Hot Encoding
- Stratified train-test split
- StandardScaler-based feature scaling

The ten user-facing input features are transformed into twelve numerical model features after categorical encoding.

## Machine Learning Models

### Logistic Regression

Used as a binary classification model to estimate the probability of a student passing or failing.

### Random Forest Classifier

A bagging-based ensemble algorithm that combines multiple decision trees to improve predictive performance and capture nonlinear relationships.

### Soft Voting Classifier

Combines the predicted probabilities of Logistic Regression and Random Forest to generate ensemble predictions.

## Hyperparameter Optimization

RandomizedSearchCV is used to identify suitable hyperparameter combinations through cross-validation.

The optimization process uses:

- Five-fold cross-validation
- Randomized parameter combinations
- Negative Log Loss scoring
- Best estimator selection

Log Loss is particularly relevant because the primary objective is probability estimation rather than only predicting a binary class.

## Model Evaluation

The following evaluation metrics are used to analyse classification performance and probability prediction quality:

| Metric | Purpose |
|--------|---------|
| Accuracy | Overall prediction correctness |
| Precision | Reliability of positive predictions |
| Recall | Ability to identify actual class observations |
| F1 Score | Balance between Precision and Recall |
| Confusion Matrix | Analysis of correct and incorrect predictions |
| ROC AUC | Ability to distinguish between passing and failing students |
| Log Loss | Evaluation of predicted probabilities |
| Brier Score | Mean squared probability prediction error |
| Calibration Curve | Comparison of predicted probabilities with observed outcomes |

Actual evaluation scores should be obtained from the executed training notebook.

## System Architecture

```mermaid
flowchart LR
    A[User] --> B[Web Dashboard]
    B --> C[JavaScript API Request]
    C --> D[FastAPI Backend]
    D --> E[Pydantic Validation]
    E --> F[Feature Encoding]
    F --> G[Trained ML Model]
    G --> H[Probability Prediction]
    H --> I[JSON Response]
    I --> B
```

## Project Structure

```text
Student-Performance-Predictor/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── main.py
├── schemas.py
├── predict.py
├── student_model_compressed.joblib
├── feature_columns.joblib
├── requirements.txt
├── .gitignore
└── README.md
```

### File Responsibilities

| File | Responsibility |
|------|----------------|
| main.py | FastAPI endpoints and exception handling |
| schemas.py | Pydantic input validation |
| predict.py | Feature preprocessing and model inference |
| index.html | Website structure |
| style.css | Responsive styling and layout |
| script.js | Frontend interactions and API communication |
| student_model_compressed.joblib | Serialized trained ML model |
| feature_columns.joblib | Model feature names and order |
| requirements.txt | Project dependencies |

## Installation and Setup

### Step 1: Create a Virtual Environment

Python 3.12 is recommended for compatibility with the trained model.

```bash
python3.12 -m venv .venv
```

### Step 2: Activate the Virtual Environment

For macOS and Linux:

```bash
source .venv/bin/activate
```

For Windows:

```powershell
.venv\Scripts\Activate.ps1
```

### Step 3: Install Dependencies

```bash
python -m pip install -r requirements.txt
```

The trained model was originally serialized using Scikit-learn 1.6.1. Matching the training environment dependencies is important for reliable model loading.

### Step 4: Start the FastAPI Server

```bash
python -m uvicorn main:app --reload
```

### Step 5: Access the Application

| Interface | URL |
|-----------|-----|
| API Home | http://127.0.0.1:8000 |
| Swagger Documentation | http://127.0.0.1:8000/docs |
| Prediction Dashboard | http://127.0.0.1:8000/dashboard/ |

## API Documentation

### Prediction Endpoint

```http
POST /predict
```

### Example Request

```json
{
    "attendance_percentage": 85,
    "weekly_study_hours": 15,
    "previous_exam_score": 70,
    "assignment_completion_percentage": 90,
    "quiz_average_score": 75,
    "practice_tests_completed": 5,
    "revision_frequency": "Daily",
    "class_participation": "High",
    "help_seeking": "Sometimes",
    "study_method": "Mixed"
}
```

### Example Response

```json
{
    "status": "success",
    "prediction": {
        "pass_probability": 85.42,
        "fail_probability": 14.58,
        "predicted_result": "Pass"
    }
}
```

The probabilities shown above are illustrative. Actual results depend on the student inputs and trained model.

### HTTP Status Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Successful prediction |
| 422 | Invalid input data |
| 500 | Internal prediction error |

## Web Dashboard

The PassLens dashboard provides:

- Interactive student information form
- Numerical and categorical input validation
- Real-time API-based predictions
- Circular probability visualization
- Pass and fail probability indicators
- Loading states
- Sample input and reset functionality
- API error handling
- Mobile-responsive design

## Future Enhancements

- Model explainability using SHAP
- Automated model retraining pipeline
- Fully serialized preprocessing pipeline
- Student-specific academic support recommendations
- Historical prediction analytics
- Automated API testing
- Docker containerization
- Cloud deployment

## Limitations

This project uses synthetic training data and is developed for educational and Machine Learning experimentation purposes.

The predicted probabilities are model estimates and should not be interpreted as guaranteed examination results or used for high-stakes academic decisions.

Real-world deployment would require representative historical student data, independent validation, reliable probability calibration, and evaluation of model fairness.

## Conclusion

PassLens demonstrates the integration of Machine Learning, statistical analysis, model optimization, REST API development, and frontend engineering into a complete predictive analytics application.

The project emphasizes modular architecture, probability-based classification, input validation, and an interactive user experience.
