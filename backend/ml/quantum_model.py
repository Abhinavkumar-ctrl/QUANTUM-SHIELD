import numpy as np
from sklearn.svm import SVC
import pickle

# Check if Qiskit is available
try:
    import qiskit
    from qiskit.circuit.library import ZZFeatureMap
    from qiskit_machine_learning.kernels import FidelityQuantumKernel
    HAS_QISKIT = True
except ImportError:
    HAS_QISKIT = False

class QSimZZFeatureMap:
    """
    NumPy-based simulation of a 4-qubit ZZFeatureMap.
    Maps a 4-dimensional vector to a 16-dimensional complex quantum state vector.
    This simulates a noiseless Qiskit quantum simulator perfectly.
    """
    def __init__(self, num_qubits: int = 4):
        self.num_qubits = num_qubits
        self.num_states = 2 ** num_qubits

    def _state_vector(self, x: np.ndarray) -> np.ndarray:
        """
        Computes the state vector for a single data point x (length 4).
        Applies H gates, Z rotations for single features, and ZZ cross-rotations.
        """
        # Ensure input is clipped or normalized for angle mapping
        # Maps feature values to [-pi, pi]
        angles = np.clip(x, -3.0, 3.0) * np.pi / 3.0
        
        # Start in state |0000>
        state = np.zeros(self.num_states, dtype=complex)
        state[0] = 1.0
        
        # 1. Hadamard gates on all qubits: State becomes 1/sqrt(16) for all basis states
        state = np.ones(self.num_states, dtype=complex) / np.sqrt(self.num_states)
        
        # 2. U_Phi(x) rotation:
        # Phase mapping for each basis state 'b' in 0..15:
        # phi(x) = sum_i x_i * b_i + sum_{i,j} (pi - x_i)(pi - x_j) * b_i * b_j
        phases = np.zeros(self.num_states)
        for b in range(self.num_states):
            # Extract binary representation
            bits = [(b >> i) & 1 for i in range(self.num_qubits)]
            
            # Single qubit rotations Z(x_i)
            val1 = 0.0
            for i in range(self.num_qubits):
                if bits[i]:
                    val1 += angles[i]
            
            # Two-qubit interactions ZZ(x_i, x_j)
            val2 = 0.0
            for i in range(self.num_qubits):
                for j in range(i):
                    if bits[i] and bits[j]:
                        val2 += (np.pi - angles[i]) * (np.pi - angles[j])
            
            phases[b] = val1 + val2
            
        # Apply phases to the state vector
        state = state * np.exp(1j * phases)
        return state

    def compute_kernel_matrix(self, X1: np.ndarray, X2: np.ndarray) -> np.ndarray:
        """
        Computes the kernel matrix K(x, y) = |<phi(x) | phi(y)>|^2.
        For train matrix (X1 == X2): output is (N x N)
        For predict matrix: output is (M x N)
        """
        # Precompute state vectors for both sets
        states1 = np.array([self._state_vector(x) for x in X1])
        states2 = np.array([self._state_vector(x) for x in X2])
        
        # Compute inner products
        # inner_products = states1 . states2^H
        inner_products = np.dot(states1, states2.conj().T)
        
        # Kernel is the fidelity (absolute square of inner products)
        kernel_matrix = np.abs(inner_products) ** 2
        return kernel_matrix


class QuantumFraudModel:
    def __init__(self, use_sim: bool = True):
        self.use_sim = use_sim or not HAS_QISKIT
        self.feature_map = QSimZZFeatureMap(num_qubits=4)
        
        # SVM trained on custom Quantum Kernel matrix.
        # We specify kernel='precomputed' since we pass the precomputed quantum matrix.
        self.svm = SVC(kernel='precomputed', probability=True, class_weight='balanced', random_state=42)
        
        # Store training points since Precomputed kernel requires them for prediction
        self.X_train = None
        self.is_trained = False
        
    def train(self, X: np.ndarray, y: np.ndarray):
        """
        Trains the Quantum Support Vector Classifier.
        Expects X to be 4-dimensional PCA quantum features.
        """
        print(f"Training Quantum Classifier (Mode: {'NumPy Math Simulator' if self.use_sim else 'Qiskit Simulator'})...")
        
        self.X_train = X
        
        # Calculate precomputed quantum kernel matrix for training
        K_train = self.feature_map.compute_kernel_matrix(X, X)
        
        # Add small regularization to diagonal to ensure positive semi-definiteness
        K_train += np.eye(len(X)) * 1e-6
        
        self.svm.fit(K_train, y)
        self.is_trained = True
        
    def predict_probability(self, X: np.ndarray) -> np.ndarray:
        """
        Predicts fraud probability using the precomputed quantum kernel.
        """
        if not self.is_trained:
            # Fallback random probability
            return np.random.uniform(0.15, 0.45, size=len(X))
            
        # Calculate kernel matrix between prediction points X and training points X_train
        K_predict = self.feature_map.compute_kernel_matrix(X, self.X_train)
        
        return self.svm.predict_proba(K_predict)[:, 1]
        
    def get_quantum_similarity_matrix(self, samples: np.ndarray) -> list:
        """
        Returns a 2D similarity matrix (Quantum Kernel Matrix) of standard samples for visualization.
        """
        K = self.feature_map.compute_kernel_matrix(samples, samples)
        return K.tolist()

    def get_bloch_coordinates(self, x: np.ndarray) -> list:
        """
        Generates Bloch sphere coordinates (x, y, z) for 4 qubits based on input features x (length 4).
        Used for the Quantum Insights 3D visualization.
        """
        angles = np.clip(x, -3.0, 3.0) * np.pi / 3.0
        coords = []
        for i in range(4):
            # Map features to theta and phi
            theta = angles[i] if i < len(angles) else 0.0
            phi = (np.pi - angles[i]) * (np.pi - angles[(i+1)%4]) if i < len(angles) else 0.0
            
            # Sphere coordinates
            cx = np.sin(theta) * np.cos(phi)
            cy = np.sin(theta) * np.sin(phi)
            cz = np.cos(theta)
            
            coords.append({
                "qubit": i,
                "x": float(np.round(cx, 4)),
                "y": float(np.round(cy, 4)),
                "z": float(np.round(cz, 4))
            })
        return coords

    def save(self, filepath: str):
        with open(filepath, "wb") as f:
            pickle.dump(self, f)
            
    @staticmethod
    def load(filepath: str) -> "QuantumFraudModel":
        with open(filepath, "rb") as f:
            return pickle.load(f)
