# Quantum-Assisted Financial Fraud Detection System (Quantum-Shield MVP)

A state-of-the-art hybrid quantum-classical artificial intelligence credit card transaction fraud detection system. This MVP integrates a Python FastAPI backend, a sqlite3 diagnostic registry, and a highly responsive, glassmorphic Vite + React + Tailwind CSS fintech dashboard.

---

## 🔮 System Architecture

The core threat calculation blends classical high-throughput algorithms with quantum Hilbert space vector classifications:

1. **Preprocessing Layer**: Prepares numerical transactions (using `StandardScaler`) and applies Principal Component Analysis (PCA) to project high-dimensional transaction features down to 4 principal components.
2. **Classical Estimators (70% weight)**: Coordinates **XGBoost** (primary classification) and **Isolation Forest** (anomaly detection) for high-speed pattern audits.
3. **Quantum Core (30% weight)**: Maps PCA transaction parameters to a 4-qubit quantum state vector using a **ZZFeatureMap**, evaluates similarity matrices using a **Fidelity Quantum Kernel**, and classifies vectors with a **Support Vector Machine (QSVM)**.
4. **Explainable AI (XAI) Engine**: Tracks transaction parameters against rule heuristics (midnight off-hours, geo-travel speed velocity anomalies, unregistered browser OS configurations) to yield granular, human-readable diagnostics.

### Threat Scoring Formula
$$\text{Threat Index} = 0.7 \times \text{Score}_{\text{Classical}} + 0.3 \times \text{Score}_{\text{Quantum}}$$

> [!IMPORTANT]
> **Windows Python 3.13 Compatibility Fallback**: 
> Installing binary C++ libraries like Qiskit on Windows (specifically Python 3.13) can occasionally fail due to compiler toolchain dependencies. 
> To ensure the system operates **out of the box**, the system includes a high-fidelity **NumPy-based Quantum state-vector emulator** which calculates the exact mathematical rotations of a noiseless ZZFeatureMap and precomputes state overlap fidelity kernels. If Qiskit is not imported, the system transparently utilizes this math emulator with no loss of numerical accuracy or classification capacity!

---

## 🚀 Installation & Local Launch

### Prerequisites
- Python 3.8+ (tested on Python 3.13.0)
- Node.js v18+ (tested on Node v22.20.0)

---

### 1. Backend Service Launch

1. Open a terminal and navigate to the `backend/` workspace folder:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows (PowerShell):
   .\venv\Scripts\Activate.ps1
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the FastAPI server using Uvicorn:
   ```bash
   python main.py
   ```
   *The backend will boot, auto-initialize `quantum_fraud.db` tables, generate mock datasets, pre-train model engines, and listen on [http://127.0.0.1:8000](http://127.0.0.1:8000).*

---

### 2. Frontend Interface Launch

1. Open a new terminal and navigate to the `frontend/` workspace folder:
   ```bash
   cd frontend
   ```
2. Install Node modules:
   ```bash
   npm install
   ```
3. Boot the Vite development environment server:
   ```bash
   npm run dev
   ```
   *The server will spin up and launch on [http://localhost:3000](http://localhost:3000) (proxying API commands dynamically to the backend port 8000).*

---

## 🛠️ API Reference Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/predict` | Runs classical-quantum validation on a transaction object. |
| `POST` | `/api/upload` | Accepts a credit card CSV, trains classifiers, and updates system telemetry. |
| `GET` | `/api/stats` | Fetches aggregate totals, daily trends, and QPU metrics. |
| `GET` | `/api/alerts` | Pulls lists of unresolved high-risk threat alerts. |
| `GET` | `/api/transactions` | Logs historical transaction ledgers. |
| `POST` | `/api/chatbot` | Chat assistant responding to diagnostic and vector queries. |
| `GET` | `/api/export` | Downloads transaction logs in CSV format. |

---

## ⚡ Key Highlights & Premium Additions

- **Web Audio Alert Synths**: Detects high-risk transactions during simulation and synthesizes alarms natively in the browser via oscillator nodes.
- **Bloch Sphere projections**: Renders a 2D vector coordinate dashboard demonstrating real-time qubit state shifts relative to feature drift.
- **Explainable AI drawer**: Pulls granular reports (geo-velocity mismatches, device configurations) for active logs.
- **Diagnostic AI chat companion**: An active side-drawer responding to query histories and general cybersecurity questions.
