# 🛡️ CyberShield

> AI-Powered Network Intrusion Detection System using Graph Attention Networks (GAT)

CyberShield is a Graph Neural Network-based Intrusion Detection System that analyzes network traffic and classifies malicious attacks using a Graph Attention Network trained on the CICIDS2017 dataset.

The system provides an interactive web dashboard where users can upload network traffic CSV files and instantly visualize attack predictions, attack distribution, and detection statistics.

---

## 🚀 Features

- 📂 Upload network traffic CSV files
- 🧠 Graph Attention Network (GAT) based intrusion detection
- 📊 Interactive attack distribution dashboard
- 🎯 Confidence score prediction
- 📈 Attack statistics and summary cards
- ⚡ FastAPI backend
- 🎨 React + Vite frontend
- 🌐 Interactive visualization using Plotly
- 🔥 Supports 14 attack categories

---

## 🏗️ Project Architecture

```
CyberShield
│
├── backend/
│   ├── routes/
│   ├── services/
│   └── main.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│
├── graph/
├── models/
├── preprocessing/
├── saved_models/
├── dataset/
└── utils/
```

---

## 🧠 Model

Model Architecture

- Graph Attention Network (GAT)
- PyTorch Geometric
- Multi-head Attention
- Graph-based Network Flow Classification

Dataset

- CICIDS2017
- 225,745 network flows
- 78 engineered features
- 14 attack classes

---

## 🛠️ Tech Stack

### Backend

- Python
- FastAPI
- PyTorch
- PyTorch Geometric
- Scikit-learn
- Pandas

### Frontend

- React
- Vite
- Tailwind CSS
- Axios
- Plotly.js
- Heroicons

---

## 📊 Supported Attack Types

- BENIGN
- Bot
- DDoS
- DoS Hulk
- DoS GoldenEye
- DoS Slowhttptest
- DoS slowloris
- FTP-Patator
- SSH-Patator
- PortScan
- Infiltration
- Web Attack - Brute Force
- Web Attack - Sql Injection
- Web Attack - XSS

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/CyberShield.git

cd CyberShield
```

---

### Backend

```bash
python -m venv .venv

source .venv/bin/activate
```

Windows

```bash
.venv\Scripts\activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run backend

```bash
python -m uvicorn backend.main:app --reload
```

Backend runs on

```
http://127.0.0.1:8000
```

---

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

## 📸 Dashboard

Features include

- Upload CSV
- Attack Summary
- Detection Rate
- Top Attack
- Interactive Charts
- Attack Distribution
- Prediction Confidence

---

## 📈 Future Improvements

- Interactive Network Graph Visualization
- Real-time Packet Capture
- Live Intrusion Detection
- Explainable AI (GAT Attention Visualization)
- PDF Report Generation
- Threat Severity Classification
- Authentication Dashboard

---

## 👨‍💻 Author

**Karthik V**

Computer Science Engineering

---

## 📄 License

This project is developed for academic and research purposes.