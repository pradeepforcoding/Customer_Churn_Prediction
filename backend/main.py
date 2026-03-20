from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from imblearn.over_sampling import SMOTE
import os

app = FastAPI()

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables to hold data and model
DATA_PATH = "WA_Fn-UseC_-Telco-Customer-Churn.csv"
model = None
le_dict = {}
df_original = None
X_columns = []

def load_and_train():
    global model, le_dict, df_original, X_columns
    if not os.path.exists(DATA_PATH):
        raise FileNotFoundError(f"Data file not found at {DATA_PATH}")

    df = pd.read_csv(DATA_PATH)
    df["TotalCharges"] = pd.to_numeric(df["TotalCharges"], errors="coerce")
    df = df.dropna()
    df["SeniorCitizen"] = df["SeniorCitizen"].map({0: "No", 1: "Yes"})
    df_original = df.copy()

    df_model = df.drop("customerID", axis=1)
    
    # Initialize LabelEncoders
    le_dict = {}
    for col in df_model.columns:
        if df_model[col].dtype == "object":
            le = LabelEncoder()
            df_model[col] = le.fit_transform(df_model[col])
            le_dict[col] = le
            
    X = df_model.drop("Churn", axis=1)
    y = df_model["Churn"]
    X_columns = X.columns.tolist()

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42)
    
    smote = SMOTE(random_state=42)
    X_train_bal, y_train_bal = smote.fit_resample(X_train, y_train)
    
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train_bal, y_train_bal)
    print("Model trained successfully!")

# Initialize state on startup
@app.on_event("startup")
async def startup_event():
    load_and_train()

class ChurnInput(BaseModel):
    gender: str
    SeniorCitizen: str
    Partner: str
    Dependents: str
    tenure: int
    PhoneService: str
    MultipleLines: str
    InternetService: str
    OnlineSecurity: str
    OnlineBackup: str
    DeviceProtection: str
    TechSupport: str
    StreamingTV: str
    StreamingMovies: str
    Contract: str
    PaperlessBilling: str
    PaymentMethod: str
    MonthlyCharges: float
    TotalCharges: float

@app.get("/")
def read_root():
    return {"message": "Customer Churn Prediction API is running"}

@app.get("/stats")
def get_stats():
    if df_original is None:
        return {"error": "Data not loaded"}
    
    churn_counts = df_original["Churn"].value_counts()
    churn_yes = int(churn_counts.get("Yes", 0))
    churn_no = int(churn_counts.get("No", 0))
    total = len(df_original)
    churn_rate = round((churn_yes / total) * 100, 2)
    
    avg_bill_churned = round(float(df_original[df_original["Churn"] == "Yes"]["MonthlyCharges"].mean()), 2)
    avg_tenure_churned = round(float(df_original[df_original["Churn"] == "Yes"]["tenure"].mean()), 1)

    return {
        "total_customers": total,
        "churned": churn_yes,
        "retained": churn_no,
        "churn_rate": churn_rate,
        "avg_bill_churned": avg_bill_churned,
        "avg_tenure_churned": avg_tenure_churned
    }

@app.get("/charts/contract-churn")
def get_contract_churn():
    # Group by contract and churn
    data = df_original.groupby(["Contract", "Churn"]).size().unstack(fill_value=0)
    result = []
    for contract in data.index:
        result.append({
            "name": contract,
            "Retained": int(data.loc[contract, "No"]),
            "Churned": int(data.loc[contract, "Yes"])
        })
    return result

@app.get("/charts/monthly-charges")
def get_monthly_charges_dist():
    # Create bins for monthly charges
    bins = [0, 20, 40, 60, 80, 100, 120]
    labels = ["0-20", "21-40", "41-60", "61-80", "81-100", "101-120"]
    df_bins = df_original.copy()
    df_bins["Range"] = pd.cut(df_bins["MonthlyCharges"], bins=bins, labels=labels)
    data = df_bins.groupby(["Range", "Churn"]).size().unstack(fill_value=0)
    result = []
    for r in labels:
        if r in data.index:
            result.append({
                "range": r,
                "Retained": int(data.loc[r, "No"]),
                "Churned": int(data.loc[r, "Yes"])
            })
    return result

@app.get("/charts/risk-segmentation")
def get_risk_segmentation():
    df_m = df_original.copy()
    df_m = df_m.drop("customerID", axis=1)
    
    # Use pre-fitted LabelEncoders
    for col, le in le_dict.items():
        if col != "Churn":
            df_m[col] = le.transform(df_m[col])
            
    X = df_m.drop("Churn", axis=1)
    probs = model.predict_proba(X)[:, 1]
    
    high_mask = probs >= 0.70
    medium_mask = (probs >= 0.40) & (probs < 0.70)
    low_mask = probs < 0.40
    
    high = int(np.sum(high_mask))
    medium = int(np.sum(medium_mask))
    low = int(np.sum(low_mask))
    
    return [
        {
            "name": "High Risk", 
            "value": high, 
            "color": "#e63946",
            "insight": "High churn probability driven by fiber optic internet and monthly contracts.",
            "drivers": ["Fiber Optic", "Month-to-month", "High Monthly Charges"]
        },
        {
            "name": "Medium Risk", 
            "value": medium, 
            "color": "#f39c12",
            "insight": "Moderate risk often seen in customers with DSL but lacking security services.",
            "drivers": ["DSL", "No Online Security", "Electronic Check"]
        },
        {
            "name": "Low Risk", 
            "value": low, 
            "color": "#2ecc71",
            "insight": "Highly loyal segment typically on multi-year contracts with bundled services.",
            "drivers": ["Two-year Contract", "Long Tenure", "No Internet Service"]
        }
    ]

@app.post("/predict")
def predict(input_data: ChurnInput):
    data_dict = input_data.dict()
    input_df = pd.DataFrame([data_dict])
    
    # Process for model
    for col in input_df.columns:
        if col in le_dict:
            le = le_dict[col]
            # Handle potential unseen labels gracefully
            try:
                input_df[col] = le.transform(input_df[col])
            except ValueError:
                # Fallback to a default if unseen
                input_df[col] = 0 

    prob = model.predict_proba(input_df)[0][1]
    percentage = round(float(prob * 100), 2)
    
    risk_level = "Low"
    if prob >= 0.70:
        risk_level = "High"
    elif prob >= 0.40:
        risk_level = "Medium"
        
    return {
        "probability": prob,
        "percentage": percentage,
        "risk_level": risk_level
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
