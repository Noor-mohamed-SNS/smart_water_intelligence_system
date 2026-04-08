import pandas as pd
from model import predict_logic
import os

class WaterService:
    def predict_availability(self, data):
        return predict_logic(data.rainfall, data.temperature, data.reservoir_level)

    def get_mock_dataset(self):
        try:
            # Locate the mock_data.csv file
            file_path = os.path.join(os.path.dirname(__file__), "..", "data", "mock_data.csv")
            df = pd.read_csv(file_path)
            return df.to_dict(orient="records")
        except Exception as e:
            return {"error": f"Dataset not found or cannot be read: {str(e)}"}
