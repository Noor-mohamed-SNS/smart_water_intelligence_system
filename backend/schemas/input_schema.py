from pydantic import BaseModel

class PredictionInput(BaseModel):
    rainfall: float
    temperature: float
    reservoir_level: float
