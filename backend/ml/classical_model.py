import numpy as np
from sklearn.ensemble import IsolationForest
import pickle

try:
    from xgboost import XGBClassifier
    HAS_XGB = True
except ImportError:
    from sklearn.ensemble import RandomForestClassifier
    HAS_XGB = False

class ClassicalFraudModel:
    def __init__(self):
        if HAS_XGB:
            # scale_pos_weight compensates for class imbalance
            self.classifier = XGBClassifier(
                n_estimators=100, 
                max_depth=4, 
                learning_rate=0.1, 
                scale_pos_weight=5.0, 
                random_state=42
            )
        else:
            self.classifier = RandomForestClassifier(
                n_estimators=100,
                max_depth=8,
                class_weight="balanced",
                random_state=42
            )
            
        self.anomaly_detector = IsolationForest(
            n_estimators=100, 
            contamination=0.15, 
            random_state=42
        )
        self.is_trained = False
        
    def train(self, X: np.ndarray, y: np.ndarray):
        """
        Trains both XGBoost/RandomForest and Isolation Forest
        """
        print(f"Training Classical Classifiers (Using {'XGBoost' if HAS_XGB else 'RandomForest'})...")
        self.classifier.fit(X, y)
        
        print("Training Isolation Forest Anomaly Detector...")
        self.anomaly_detector.fit(X)
        
        self.is_trained = True
        
    def predict_probability(self, X: np.ndarray) -> np.ndarray:
        """
        Calculates standard classification fraud probability
        """
        if not self.is_trained:
            # Fallback to simple random score if not trained
            return np.random.uniform(0.1, 0.4, size=len(X))
        return self.classifier.predict_proba(X)[:, 1]
        
    def predict_anomaly_score(self, X: np.ndarray) -> np.ndarray:
        """
        Calculates anomaly score from Isolation Forest.
        Returns scaled anomaly score between 0 and 1, where values closer to 1 are anomalous.
        """
        if not self.is_trained:
            return np.random.uniform(0.1, 0.4, size=len(X))
            
        # Isolation forest decision_function returns negative values for anomalies.
        # We invert and normalize to [0, 1] range.
        raw_scores = self.anomaly_detector.decision_function(X)
        # Shift values: normal is positive (up to ~0.5), anomaly is negative (down to -0.5).
        # We'll map this to 0-1 scale.
        scaled_scores = 1.0 / (1.0 + np.exp(raw_scores * 8)) # Sigmoid mapping
        return scaled_scores

    def get_feature_importances(self) -> list:
        """
        Returns feature importance rankings for XAI dashboard visualization.
        """
        if not self.is_trained:
            # Return uniform mock values
            return [{"name": f"Feature {i}", "value": 0.03} for i in range(1, 11)]
            
        if HAS_XGB:
            importances = self.classifier.feature_importances_
        else:
            importances = self.classifier.feature_importances_
            
        features = [f"V{i}" for i in range(1, 29)] + ["Amount"]
        items = [{"name": features[i], "value": float(np.round(importances[i], 4))} for i in range(len(features))]
        # Sort by importance
        items.sort(key=lambda x: x["value"], reverse=True)
        return items[:10]

    def save(self, filepath: str):
        with open(filepath, "wb") as f:
            pickle.dump(self, f)
            
    @staticmethod
    def load(filepath: str) -> "ClassicalFraudModel":
        with open(filepath, "rb") as f:
            return pickle.load(f)
