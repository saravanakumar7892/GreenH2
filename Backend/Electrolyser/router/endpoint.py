import os
import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from fastapi import APIRouter , Depends
from Schema.schema import Electrolyser, ElectrolyserResponse
import pickle
import pandas as pd
from db.utils import * 
model_endpoint = APIRouter()
@model_endpoint.post("/predict", response_model=ElectrolyserResponse)
async def predict_electrolyser(data: Electrolyser ,  session: Session = Depends(get_session)):
    MODEL_PATH = os.path.join("model/electrolyser_pipeline.pkl")
    with open(MODEL_PATH, "rb") as f:
        pipeline = pickle.load(f)
        input_features = {
            'Utot (V)':data.u_total,
            'J (A/cmｲ)': data.current_density,
            "I (A)": data.current,
            "TinAIR (ｰC)": data.temp_air_inlet,
            "ToutAIR (ｰC)": data.temp_air_outlet,
            "TinWAT (ｰC)": data.temp_water_inlet,
            "ToutWAT (ｰC)": data.temp_water_outlet,
            "PinAIR (mbara)": data.pressure_air_inlet,
            "PoutAIR (mbara)": data.pressure_air_outlet,
            "PinH2 (mbara)": data.pressure_hydrogen_inlet,
            "PoutH2 (mbara)": data.pressure_hydrogen_outlet,
            "DinH2 (l/mn)": data.flow_rate_hydrogen_inlet,
            "DoutH2 (l/mn)": data.flow_rate_hydrogen_outlet,
            "DinAIR (l/mn)": data.flow_rate_air_inlet,
            "DoutAIR (l/mn)": data.flow_rate_air_outlet,
            'DWAT (l/mn)': data.flow_rate_water
        }
        print(input_features)
    user_input_df = pd.DataFrame([input_features])
    prediction = pipeline.predict(user_input_df)[0]
    session.add(data)
    session.commit()
    session.refresh(data)

    response = ElectrolyserResponse(
        electrolyser_id=data.id,
        stack_issue=bool(prediction[0]),
        hydrogen_path_issue=bool(prediction[1]),
        air_path_issue=bool(prediction[2]),
        water_path_issue=bool(prediction[3]),
        sensor_issue=bool(prediction[4]),
    )
    
    session.add(response)
    session.commit()
    session.refresh(response)
    
    return response
