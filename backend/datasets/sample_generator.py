import pandas as pd
import numpy as np
import os
import random
from datetime import datetime, timedelta

def generate_mock_data(filepath: str, n_samples: int = 1500, fraud_ratio: float = 0.15):
    """
    Generates a realistic synthetic credit card fraud dataset.
    It contains:
    - Time, Amount, Class (Standard Kaggle columns)
    - V1 to V28 (PCA features mimicking creditcardfraud dataset)
    - Metadata for geo-velocity, timing, and device security analytics (XAI context)
    """
    print(f"Generating {n_samples} mock transaction samples (Fraud Ratio: {fraud_ratio})...")
    np.random.seed(42)
    random.seed(42)

    # Standard columns
    times = np.linspace(0, 172800, n_samples) # 2 days in seconds
    amounts = []
    classes = []
    
    # PCA features (V1-V28)
    v_features = {f"V{i}": [] for i in range(1, 29)}
    
    # Metadata for advanced explanation (Geo-velocity, timing, device)
    countries = ["US", "UK", "CA", "DE", "FR", "JP", "IN", "BR", "AU"]
    devices = ["iPhone 13", "Samsung Galaxy S22", "MacBook Pro", "Windows Desktop", "Ubuntu Server", "Google Pixel 6"]
    
    tx_metadata = {
        "transaction_id": [],
        "country": [],
        "device": [],
        "hour": [],
        "geo_velocity_kmh": [],
        "country_mismatch": [],
        "is_midnight": []
    }

    for i in range(n_samples):
        txn_id = f"TXN{100000 + i}"
        is_fraud = 1 if (random.random() < fraud_ratio) else 0
        classes.append(is_fraud)
        tx_metadata["transaction_id"].append(txn_id)
        
        # Base amount
        if is_fraud:
            # Fraudulent transactions tend to be larger or outliers
            amount = float(np.round(np.random.exponential(450) + 50, 2))
            is_midnight = 1 if (random.random() < 0.6) else 0 # 60% are midnight
            country_mismatch = 1 if (random.random() < 0.5) else 0
            geo_vel = float(np.round(np.random.uniform(500, 1200), 2)) if country_mismatch else float(np.round(np.random.uniform(0, 100), 2))
            country = random.choice(countries[1:]) if country_mismatch else "US"
            device = "Unknown Linux Device" if (random.random() < 0.7) else random.choice(devices)
        else:
            # Normal transactions
            amount = float(np.round(np.random.exponential(60) + 5, 2))
            is_midnight = 1 if (random.random() < 0.15) else 0 # 15% midnight
            country_mismatch = 0
            geo_vel = float(np.round(np.random.uniform(0, 80), 2))
            country = "US"
            device = random.choice(devices)
            
        hour = random.randint(0, 5) if is_midnight else random.randint(6, 23)
        
        amounts.append(amount)
        tx_metadata["country"].append(country)
        tx_metadata["device"].append(device)
        tx_metadata["hour"].append(hour)
        tx_metadata["geo_velocity_kmh"].append(geo_vel)
        tx_metadata["country_mismatch"].append(country_mismatch)
        tx_metadata["is_midnight"].append(is_midnight)

        # Generate V1 to V28 PCA-like variables
        # For fraud, skew them so ML models can learn patterns
        for v in range(1, 29):
            if is_fraud:
                # Skew features slightly
                val = np.random.normal(loc=random.choice([-1.5, 1.5]), scale=1.5)
            else:
                val = np.random.normal(loc=0.0, scale=1.0)
            v_features[f"V{v}"].append(float(np.round(val, 4)))

    # Assemble pandas dataframe
    data = {
        "Time": times.astype(int),
        "Amount": amounts,
        **v_features,
        "Class": classes,
        **tx_metadata
    }
    
    df = pd.DataFrame(data)
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    df.to_csv(filepath, index=False)
    print(f"Dataset generated successfully at {filepath} ({df.shape[0]} rows).")
    return df

if __name__ == "__main__":
    generate_mock_data("mock_creditcard.csv")
