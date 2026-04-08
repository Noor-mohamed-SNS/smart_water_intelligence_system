# Smart Water Intelligence Platform (SWIP)

Big Data-based water resource management system that predicts water availability (Scarcity / Normal / Surplus) for the next 6 months. Designed as a complete production-style university project.

## Project Structure
- `backend/`: FastAPI application handling ML predictive logic.
- `frontend/`: React + Chart.js modern UI dashboard.
- `data/`: Mock dataset generation logic.

---

## 📦 INSTALLATION GUIDE (VERY IMPORTANT)

### 1. Backend Setup (FastAPI)
Open a terminal and run the following commands:
```bash
cd backend
python -m venv venv

# Activate Virtual Environment
# For Windows:
venv\Scripts\activate
# For Mac/Linux:
source venv/bin/activate

# Install requirements
pip install -r requirements.txt

# Start the server
uvicorn app:app --reload
```
The API will run on `http://127.0.0.1:8000`.

### 2. Frontend Setup (React)
Open a new terminal and run:
```bash
cd frontend

# Install node modules
npm install

# Start the application
npm start
```
The React App will run on `http://localhost:3000`.

---

## Architecture
- **Routes (`backend/routes`)**: API endpoints like `/predict`.
- **Services (`backend/services`)**: Business and database interactions.
- **Model (`backend/model.py`)**: Prediction logic and algorithms.
- **Schemas (`backend/schemas`)**: Request and Validation models.

## Technologies Used
- Backend: Python, FastAPI, Pandas, Scikit-learn, Numpy
- Frontend: React.js, Chart.js, Axios
