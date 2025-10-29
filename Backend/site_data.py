"""
Site Data Module - Handles loading and inserting site energy data from CSV files
"""
import pandas as pd
from pymongo import MongoClient
from typing import Dict, List, Optional
import os

class SiteDataProcessor:
    def __init__(self, db_name: str = 'GreenHydrogen', mongo_uri: str = 'localhost:27017'):
        self.db_name = db_name
        self.mongo_uri = mongo_uri
        self.client = None
        self.db = None
    
    def connect_to_mongo(self):
        """Establish MongoDB connection"""
        try:
            self.client = MongoClient(self.mongo_uri)
            self.db = self.client[self.db_name]
            return True
        except Exception as e:
            print(f"❌ Error connecting to MongoDB: {e}")
            return False
    
    def close_connection(self):
        """Close MongoDB connection"""
        if self.client:
            self.client.close()
    
    def convert_row(self, row: pd.Series) -> Dict:
        """Convert pandas row to MongoDB document"""
        try:
            return {
                "City": str(row["City"]).strip(),
                "Latitude": float(row["Latitude"]),
                "Longitude": float(row["Longitude"]),
                "Solar_Irradiance_kWh/m²/day": float(row["Solar_Irradiance_kWh/m²/day"]),
                "Temperature_C": float(row["Temperature_C"]),
                "Wind_Speed_m/s": float(row["Wind_Speed_m/s"]),
                "PV_Power_kW": int(row["PV_Power_kW"]),
                "Wind_Power_kW": int(row["Wind_Power_kW"]),
                "Electrolyzer_Efficiency_%": float(str(row["Electrolyzer_Efficiency_%"]).replace('%', '')),
                "Hydrogen_Production_kg/day": int(row["Hydrogen_Production_kg/day"]),
                "Desalination_Power_kW": float(row["Desalination_Power_kW"]),
                "System_Efficiency_%": float(str(row["System_Efficiency_%"]).replace('%', '')),
                "Feasibility_Score": float(row["Feasibility_Score"]),
                "city_name": str(row["city_name"]).strip() if pd.notna(row["city_name"]) else None
            }
        except Exception as e:
            print(f"❌ Error converting row: {e}")
            return None
    
    def load_csv_data(self, csv_file: str) -> List[Dict]:
        """Load and convert CSV data"""
        try:
            if not os.path.exists(csv_file):
                print(f"⚠️ CSV file not found: {csv_file}")
                return []
            
            df = pd.read_csv(csv_file)
            data = []
            
            for _, row in df.iterrows():
                converted_row = self.convert_row(row)
                if converted_row:
                    data.append(converted_row)
            
            return data
        except Exception as e:
            print(f"❌ Error loading CSV data from {csv_file}: {e}")
            return []
    
    def insert_site_data(self, csv_file: str, collection_name: str = "city_energy_data") -> bool:
        """Insert site data into MongoDB"""
        try:
            if not self.connect_to_mongo():
                return False
            
            collection = self.db[collection_name]
            
            # Check if data already exists
            if collection.count_documents({}) > 0:
                print(f"⚠️ Skipping {collection_name}: Data already exists in {self.db_name}.{collection_name}")
                return True
            
            # Load and insert data
            data = self.load_csv_data(csv_file)
            if data:
                result = collection.insert_many(data)
                print(f"✅ Inserted {len(result.inserted_ids)} documents into {self.db_name}.{collection_name}")
                return True
            else:
                print(f"⚠️ No data found in CSV file: {csv_file}")
                return False
                
        except Exception as e:
            print(f"❌ Error inserting site data: {e}")
            return False
        finally:
            self.close_connection()
    
    def process_site_data(self, csv_file: str, collection_name: str = "city_energy_data") -> bool:
        """Process site data with comprehensive error handling"""
        print(f"🔄 Processing site data from: {csv_file}")
        
        if self.insert_site_data(csv_file, collection_name):
            print(f"✅ Site data processing complete")
            return True
        else:
            print(f"❌ Failed to process site data")
            return False

# Default configuration
DEFAULT_CSV_FILE = "./Dataset/cleaned_file_with_city_names.csv"
DEFAULT_COLLECTION = "city_energy_data"

def process_site_data(csv_file: Optional[str] = None, collection_name: Optional[str] = None) -> bool:
    """Convenience function to process site data"""
    if csv_file is None:
        csv_file = DEFAULT_CSV_FILE
    if collection_name is None:
        collection_name = DEFAULT_COLLECTION
    
    processor = SiteDataProcessor()
    return processor.process_site_data(csv_file, collection_name)
