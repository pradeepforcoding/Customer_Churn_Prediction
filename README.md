# Customer Churn Prediction Dashboard

This project is a full-stack web application designed to predict customer churn using machine learning. It features a modern React-based frontend and a FastAPI backend.

## 🚀 Features
- **Real-time Prediction**: predict churn probability for individual customers.
- **Risk Segmentation**: visualize customer risk categories (High, Medium, Low).
- **Interactive Dashboard**: charts and statistics on churn rates and customer trends.
- **Modern UI**: build with React, Vite, and Ant Design.

---

## 🛠️ Prerequisites
- **Python 3.8+**
- **Node.js 14+**
- **npm** (Node Package Manager)

---

## 📥 Installation & Setup

### ⚡ Quick Start (Recommended)
We've included automated startup scripts to run both servers simultaneously:
- **Windows**: Double-click `start_project.bat`
- **Linux/Mac/Git Bash**: Run `./start_project.sh`

---

### 1. Clone the Portfolio
```bash
git clone https://github.com/pradeepforcoding/Customer_Churn_Prediction.git
cd Customer_Churn_Prediction
```

### 2. Backend Setup (FastAPI)
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install the required packages:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the backend server:
   ```bash
   python main.py
   ```
   The backend will be available at [http://localhost:8000](http://localhost:8000).

---

### 3. Frontend Setup (React + Vite)
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The application will be accessible at [http://localhost:3000](http://localhost:3000).

---

## 📊 API Documentation
Once the backend is running, you can explore the interactive API docs:
- **Swagger UI**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc**: [http://localhost:8000/redoc](http://localhost:8000/redoc)

## 🐳 Deployment (Optional)
The `vite.config.js` is pre-configured to handle proxying to the backend and allows connection from varied hosts (useful for ngrok or local network testing).

---

Created by [Pradeep](https://github.com/pradeepforcoding)
