import numpy as np
import pandas as pd
import os
import pickle
from backend.ml.preprocess import PreprocessingPipeline, detect_rule_anomalies
from backend.ml.classical_model import ClassicalFraudModel
from backend.ml.quantum_model import QuantumFraudModel

class HybridFraudEngine:
    def __init__(self):
        self.pipeline = PreprocessingPipeline(n_quantum_features=4)
        self.classical_model = ClassicalFraudModel()
        self.quantum_model = QuantumFraudModel()
        self.is_trained = False
        
    def train_system(self, df: pd.DataFrame):
        """
        Trains the entire preprocessing and hybrid machine learning architecture.
        """
        print("Starting training of Quantum-Classical Hybrid AI Engine...")
        
        # Fit Preprocessor
        self.pipeline.fit(df)
        transformed = self.pipeline.transform(df)
        
        X_classical = transformed["classical"]
        X_quantum = transformed["quantum"]
        y = transformed["labels"]
        
        # Train Classical models
        self.classical_model.train(X_classical, y)
        
        # Train Quantum model (train on a subset of up to 400 samples to keep SVM precomputed kernel calculations super fast and performant!)
        subset_size = min(400, len(X_quantum))
        indices = np.random.choice(len(X_quantum), subset_size, replace=False)
        X_quantum_sub = X_quantum[indices]
        y_sub = y[indices]
        
        self.quantum_model.train(X_quantum_sub, y_sub)
        
        self.is_trained = True
        print("Quantum-Classical Hybrid AI Engine trained successfully!")
        
    def predict_transaction(self, tx_dict: dict) -> dict:
        """
        Runs the full hybrid real-time inference pipeline on a single transaction dictionary.
        """
        # Convert single transaction to dataframe for pipeline processing
        # Ensure it has all standard features, fill defaults if missing
        tx_clean = tx_dict.copy()
        
        # List of V1 to V28
        for i in range(1, 29):
            if f"V{i}" not in tx_clean:
                tx_clean[f"V{i}"] = float(np.random.normal(0, 0.5))
                
        if "Amount" not in tx_clean:
            tx_clean["Amount"] = 10.0
            
        df_tx = pd.DataFrame([tx_clean])
        
        # Rule-based explainable AI triggers
        reasons = detect_rule_anomalies(tx_clean)
        
        if not self.is_trained:
            # Empty mock response if engine is not trained
            mock_class = np.random.uniform(0.05, 0.25)
            mock_quant = np.random.uniform(0.05, 0.25)
            final = 0.7 * mock_class + 0.3 * mock_quant
            
            return {
                "transaction_id": tx_clean.get("transaction_id", "TXN_MOCK"),
                "classical_score": float(np.round(mock_class, 4)),
                "quantum_score": float(np.round(mock_quant, 4)),
                "final_score": float(np.round(final, 4)),
                "risk_level": "LOW",
                "reasons": reasons if reasons else ["Standard transaction parameters"],
                "bloch_coords": []
            }
            
        # Run preprocessing
        features = self.pipeline.transform(df_tx)
        
        X_c = features["classical"]
        X_q = features["quantum"]
        
        # 1. Classical ML Probability
        prob_classical = self.classical_model.predict_probability(X_c)[0]
        # Mix in Isolation Forest anomaly score slightly to enrich the classical score
        anomaly_classical = self.classical_model.predict_anomaly_score(X_c)[0]
        classical_score = 0.8 * prob_classical + 0.2 * anomaly_classical
        
        # 2. Quantum ML Probability
        quantum_score = self.quantum_model.predict_probability(X_q)[0]
        
        # 3. Hybrid Blending
        final_score = 0.7 * classical_score + 0.3 * quantum_score
        
        # Adjust risk level labels
        if final_score >= 0.70:
            risk_level = "HIGH"
            if not reasons:
                reasons.append("High model score across multiple principal components")
        elif final_score >= 0.35:
            risk_level = "MEDIUM"
            if not reasons:
                reasons.append("Borderline classical-quantum risk indicators detected")
        else:
            risk_level = "LOW"
            if not reasons:
                reasons.append("Safe structural signature matched")

        # Bloch coordinates for 3D state visualization on frontend
        bloch_coords = self.quantum_model.get_bloch_coordinates(X_q[0])
        
        return {
            "transaction_id": tx_clean.get("transaction_id", "TXN_UNKNOWN"),
            "classical_score": float(np.round(classical_score, 4)),
            "quantum_score": float(np.round(quantum_score, 4)),
            "final_score": float(np.round(final_score, 4)),
            "risk_level": risk_level,
            "reasons": reasons,
            "bloch_coords": bloch_coords
        }

    def save(self, folder: str):
        os.makedirs(folder, exist_ok=True)
        self.pipeline.save(os.path.join(folder, "pipeline.pkl"))
        self.classical_model.save(os.path.join(folder, "classical.pkl"))
        self.quantum_model.save(os.path.join(folder, "quantum.pkl"))
        
    @staticmethod
    def load(folder: str) -> "HybridFraudEngine":
        engine = HybridFraudEngine()
        engine.pipeline = PreprocessingPipeline.load(os.path.join(folder, "pipeline.pkl"))
        engine.classical_model = ClassicalFraudModel.load(os.path.join(folder, "classical.pkl"))
        engine.quantum_model = QuantumFraudModel.load(os.path.join(folder, "quantum.pkl"))
        engine.is_trained = True
        return engine
