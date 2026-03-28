import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib
import os

def train():
    # Sync data generation for ATM/bank withdrawal fraud cases
    # Features: fraud_type, amount, hour, lat, lon
    # Target: risk_location_category (e.g., 0=T-Nagar, 1=Anna Nagar, 2=RS Puram)
    
    data = {
        "fraud_type": ["UPI", "Card Cloning", "Phishing", "Vishing", "ATM Skimming"] * 200,
        "amount": np.random.randint(1000, 100000, 1000),
        "hour": np.random.randint(0, 24, 1000),
        "location_id": np.random.randint(0, 3, 1000)
    }
    
    df = pd.DataFrame(data)
    
    # Preprocessing
    le_type = LabelEncoder()
    df["fraud_type_enc"] = le_type.fit_transform(df["fraud_type"])
    
    X = df[["fraud_type_enc", "amount", "hour"]]
    y = df["location_id"]
    
    # Model selection
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X, y)
    
    # Save components
    joblib.dump(model, "model.pkl")
    joblib.dump(le_type, "type_encoder.pkl")
    
    print("Model trained and saved successfully.")

if __name__ == "__main__":
    train()
