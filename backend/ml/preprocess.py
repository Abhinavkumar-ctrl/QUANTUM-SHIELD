import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
# To save models if needed, we can just use normal python pickling or keep them in memory.
import pickle
import os

class PreprocessingPipeline:
    def __init__(self, n_quantum_features: int = 4):
        self.n_quantum_features = n_quantum_features
        self.scaler = StandardScaler()
        self.pca = PCA(n_components=n_quantum_features)
        self.is_fitted = False
        
    def fit(self, df: pd.DataFrame):
        """
        Fits the scaler on 'Amount' and fits PCA on V1-V28 features.
        """
        v_cols = [f"V{i}" for i in range(1, 29)]
        
        # Scale Amount
        self.scaler.fit(df[["Amount"]])
        
        # Fit PCA on V1-V28
        self.pca.fit(df[v_cols])
        
        self.is_fitted = True
        return self
        
    def transform(self, df: pd.DataFrame) -> dict:
        """
        Transforms transaction data into features.
        Returns:
            - classical_features: full V1-V28 + scaled Amount
            - quantum_features: 4 principal components from PCA
            - metadata: time, country, device, etc.
        """
        if not self.is_fitted:
            raise ValueError("Pipeline is not fitted yet. Call fit() first.")
            
        v_cols = [f"V{i}" for i in range(1, 29)]
        
        # Scale Amount
        scaled_amount = self.scaler.transform(df[["Amount"]])
        
        # Run PCA on V1-V28
        pca_features = self.pca.transform(df[v_cols])
        
        # Combine V1-V28 and scaled Amount for classical ML (29 features)
        classical_features = np.hstack([df[v_cols].values, scaled_amount])
        
        return {
            "classical": classical_features,
            "quantum": pca_features,
            "labels": df["Class"].values if "Class" in df.columns else None
        }

    def save(self, filepath: str):
        with open(filepath, "wb") as f:
            pickle.dump(self, f)
            
    @staticmethod
    def load(filepath: str) -> "PreprocessingPipeline":
        with open(filepath, "rb") as f:
            return pickle.load(f)


def detect_rule_anomalies(tx: dict) -> list:
    """
    Detects rule-based anomalies (Explainable AI triggers) in real time:
    - unusual transaction amount (> $500)
    - unusual transaction timing (midnight 00:00 to 05:00)
    - country mismatch or rapid location change
    - suspicious device (unknown Linux / automated script signatures)
    """
    reasons = []
    
    # Amount anomaly
    amount = tx.get("Amount", 0)
    if amount > 400:
        reasons.append(f"High-value transaction outlier (${amount:.2f})")
    elif amount > 150:
        reasons.append(f"Moderate amount above user baseline (${amount:.2f})")
        
    # Timing anomaly
    hour = tx.get("hour", 12)
    is_midnight = tx.get("is_midnight", 0)
    if is_midnight or (0 <= hour <= 5):
        reasons.append(f"Suspicious off-hours transaction (Time: {hour:02d}:00)")
        
    # Location / Geo anomaly
    country_mismatch = tx.get("country_mismatch", 0)
    geo_velocity = tx.get("geo_velocity_kmh", 0)
    country = tx.get("country", "US")
    if country_mismatch:
        reasons.append(f"Geo-location mismatch: Device active in {country} while card registered in US")
    if geo_velocity > 500:
        reasons.append(f"Unrealistic spatial transition speed ({geo_velocity} km/h) - impossible travel velocity")
    elif geo_velocity > 120:
        reasons.append(f"Rapid regional movement registered ({geo_velocity} km/h)")
        
    # Device anomalies
    device = tx.get("device", "").lower()
    if "unknown" in device or "linux" in device or "server" in device:
        reasons.append("Non-standard browser footprint: transaction originated from unknown terminal/server OS")
        
    return reasons
