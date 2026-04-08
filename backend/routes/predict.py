from fastapi import APIRouter
from schemas.input_schema import PredictionInput
from services.water_service import WaterService

router = APIRouter()
service = WaterService()

@router.post("/predict")
def predict_water_status(data: PredictionInput):
    """
    Endpoint to predict water scarcity based on input data.
    """
    prediction = service.predict_availability(data)
    return {"status": "success", "prediction": prediction}

@router.get("/data")
def get_dataset():
    """
    Endpoint to retrieve the mock dataset.
    """
    data = service.get_mock_dataset()
    return {"status": "success", "data": data}
