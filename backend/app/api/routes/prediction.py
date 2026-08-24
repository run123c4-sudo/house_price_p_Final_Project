from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import pandas as pd
import numpy as np

router = APIRouter()

class PredictionRequest(BaseModel):
    location: str
    carpet_area_sqft: float
    floor_num: int
    bathroom: int
    balcony: int
    furnishing: str
    transaction: str
    ownership: str
    facing: str

@router.post("/predict")
def predict(data: PredictionRequest):
    import app.main as main_app
    
    if main_app.model is None:
        raise HTTPException(status_code=500, detail="النموذج غير محمل")
    
    # تجهيز المفاتيح بالأسماء الدقيقة التي يطلبها الموديل
    input_data = {
        'location_grouped': [data.location],
        'carpet_area_sqft': [data.carpet_area_sqft],
        'floor_num': [data.floor_num],
        'Bathroom': [data.bathroom],
        'Balcony': [data.balcony],
        'Furnishing': [data.furnishing],
        'Transaction': [data.transaction],
        'Ownership': [data.ownership],
        'facing': [data.facing]
    }
    
    input_df = pd.DataFrame(input_data)
    
    try:
        pred_log = main_app.model.predict(input_df)[0]
        predicted_price = float(np.expm1(pred_log)) if pred_log < 25 else float(pred_log)
        return {"predicted_price": predicted_price}
    except Exception as e:
        print("\n=== تفاصيل الخطأ ===")
        print(e)
        print("===================\n")
        raise HTTPException(status_code=500, detail=str(e))