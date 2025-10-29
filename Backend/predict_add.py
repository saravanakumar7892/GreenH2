import pandas as pd
import pickle
import pymongo
from pymongo import MongoClient
from datetime import datetime
import numpy as np

class RenewableEnergyPredictor:
    def __init__(self, model_path, mongo_uri="mongodb://localhost:27017", database_name="renewable_energy", collection_name="predictions"):
        """
        Initialize the predictor with model path and MongoDB connection details.
        
        Args:
            model_path (str): Path to the pickle model file
            mongo_uri (str): MongoDB connection URI
            database_name (str): MongoDB database name
            collection_name (str): MongoDB collection name
        """
        self.model_path = model_path
        self.mongo_uri = mongo_uri
        self.database_name = database_name
        self.collection_name = collection_name
        self.model = None
        self.client = None
        self.db = None
        self.collection = None
        
    def load_model(self):
        """Load the pickle model from file."""
        with open(self.model_path, 'rb') as f:
            self.model = pickle.load(f)
            
    def connect_mongodb(self):
        """Establish connection to MongoDB."""
        self.client = MongoClient(self.mongo_uri)
        self.db = self.client[self.database_name]
        self.collection = self.db[self.collection_name]
        
    def load_csv(self, csv_path):
        """Load CSV data into pandas DataFrame."""
        return pd.read_csv(csv_path)
        
    def prepare_features(self, df):
        """
        Prepare features for model prediction.
        Assumes the model expects numerical features only.
        """
        feature_columns = [
            'Latitude', 'Longitude', 'Solar_Irradiance_kWh/m²/day',
            'Temperature_C', 'Wind_Speed_m/s', 'PV_Power_kW',
            'Wind_Power_kW', 'Electrolyzer_Efficiency_%',
            'Hydrogen_Production_kg/day', 'Desalination_Power_kW',
            'System_Efficiency_%'
        ]
        
        available_columns = [col for col in feature_columns if col in df.columns]
        return df[available_columns]
        
    def predict_feasibility(self, features):
        return self.model.predict(features)
        
    def save_to_mongodb(self, df_with_predictions):
        records = df_with_predictions.to_dict('records')
        
            
        # Insert records into MongoDB
        result = self.collection.insert_many(records)
        return result.inserted_ids
        
    def process_csv_and_predict(self, csv_path):
        """
        Main method to process CSV file, predict feasibility, and save to MongoDB.
        
        Args:
            csv_path (str): Path to the input CSV file
            
        Returns:
            list: MongoDB inserted IDs
        """
        # Load model and connect to MongoDB
        self.load_model()
        self.connect_mongodb()
        
        # Load CSV data
        df = self.load_csv(csv_path)
        
        # Prepare features for prediction
        features = self.prepare_features(df)
        
        # Make predictions
        predictions = self.predict_feasibility(features)
        
        # Add predictions to original DataFrame
        df_with_predictions = df.copy()
        df_with_predictions['feasibility_score'] = predictions
        
        # Save to MongoDB
        inserted_ids = self.save_to_mongodb(df_with_predictions)
        
        return inserted_ids
        
    def close_connection(self):
        """Close MongoDB connection."""
        if self.client:
            self.client.close()


# Convenience function for direct usage
def predict_renewable_energy_feasibility(csv_path, model_path, mongo_uri="mongodb://localhost:27017", 
                                        database_name="renewable_energy", collection_name="predictions"):
    """
    Convenience function to predict renewable energy feasibility from CSV.
    
    Args:
        csv_path (str): Path to CSV file
        model_path (str): Path to pickle model file
        mongo_uri (str): MongoDB connection URI
        database_name (str): MongoDB database name
        collection_name (str): MongoDB collection name
        
    Returns:
        list: MongoDB inserted IDs
    """
    predictor = RenewableEnergyPredictor(model_path, mongo_uri, database_name, collection_name)
    try:
        inserted_ids = predictor.process_csv_and_predict(csv_path)
        return inserted_ids
    finally:
        predictor.close_connection()


# Example usage function
def example_usage():
    """Example of how to use the module."""
    
    # Method 1: Using the class directly
    predictor = RenewableEnergyPredictor(
        model_path="path/to/your/model.pkl",
        mongo_uri="mongodb://localhost:27017",
        database_name="renewable_energy",
        collection_name="predictions"
    )
    
    try:
        inserted_ids = predictor.process_csv_and_predict("your_data.csv")
        print(f"Inserted {len(inserted_ids)} records to MongoDB")
    finally:
        predictor.close_connection()
    
    # Method 2: Using the convenience function
    inserted_ids = predict_renewable_energy_feasibility(
        csv_path="your_data.csv",
        model_path="path/to/your/model.pkl"
    )
    print(f"Inserted {len(inserted_ids)} records to MongoDB")


if __name__ == "__main__":
    example_usage()
