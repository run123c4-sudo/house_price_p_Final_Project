from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import joblib
import os
from app.api.routes import prediction

app = FastAPI(title="House Price Prediction API")

# إعداد CORS للسماح للـ Frontend بالاتصال
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = None

@app.on_event("startup")
def load_model():
    global model
    model_path = os.path.join(os.path.dirname(__file__), "../models/house_price.pkl")
    model = joblib.load(model_path)
    print("Model loaded successfully!")

@app.get("/health")
def health_check():
    return {"status": "ok"}

app.include_router(prediction.router)