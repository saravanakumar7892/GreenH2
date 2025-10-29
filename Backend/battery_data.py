"""
Battery Data Module - Handles loading and inserting battery data from MAT files
"""
import datetime
import pandas as pd
from scipy.io import loadmat
from pymongo import MongoClient
from typing import List, Dict, Optional
import os

class BatteryDataProcessor:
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
    
    def load_battery_data(self, mat_file: str, battery_name: str) -> List[Dict]:
        """Load battery data from MAT file"""
        try:
            if not os.path.exists(mat_file):
                print(f"⚠️ MAT file not found: {mat_file}")
                return []
            
            mat = loadmat(mat_file)
            counter = 0
            dataset = []
            
            for i in range(len(mat[battery_name][0,0]['cycle'][0])):
                row = mat[battery_name][0,0]['cycle'][0,i]
                if row['type'][0] == 'discharge':
                    ambient_temperature = row['ambient_temperature'][0][0]
                    date_time = datetime.datetime(int(row['time'][0][0]),
                                                int(row['time'][0][1]),
                                                int(row['time'][0][2]),
                                                int(row['time'][0][3]),
                                                int(row['time'][0][4])) \
                              + datetime.timedelta(seconds=int(row['time'][0][5]))
                    
                    data = row['data']
                    capacity = data[0][0]['Capacity'][0][0]
                    for j in range(len(data[0][0]['Voltage_measured'][0])):
                        voltage_measured = data[0][0]['Voltage_measured'][0][j]
                        current_measured = data[0][0]['Current_measured'][0][j]
                        temperature_measured = data[0][0]['Temperature_measured'][0][j]
                        current_load = data[0][0]['Current_load'][0][j]
                        voltage_load = data[0][0]['Voltage_load'][0][j]
                        time = data[0][0]['Time'][0][j]
                        
                        data_point = {
                            "cycle_number": counter + 1,
                            "ambient_temperature": float(ambient_temperature),
                            "datetime": date_time,
                            "capacity": float(capacity),
                            "voltage_measured": float(voltage_measured),
                            "current_measured": float(current_measured),
                            "temperature_measured": float(temperature_measured),
                            "current_load": float(current_load),
                            "voltage_load": float(voltage_load),
                            "time": float(time)
                        }
                        dataset.append(data_point)
                counter = counter + 1
            
            return dataset
        except Exception as e:
            print(f"❌ Error loading battery data from {mat_file}: {e}")
            return []
    
    def insert_battery_data(self, mat_file: str, battery_name: str) -> bool:
        """Insert battery data into MongoDB"""
        try:
            if not self.connect_to_mongo():
                return False
            
            collection = self.db[battery_name]
            
            # Check if data already exists
            if collection.count_documents({}) > 0:
                print(f"⚠️ Skipping {battery_name}: Data already exists in {self.db_name}.{battery_name}")
                return True
            
            # Load and insert data
            data = self.load_battery_data(mat_file, battery_name)
            if data:
                result = collection.insert_many(data)
                print(f"✅ Inserted {len(result.inserted_ids)} documents into {self.db_name}.{battery_name}")
                return True
            else:
                print(f"⚠️ No data found in MAT file for {battery_name}.")
                return False
                
        except Exception as e:
            print(f"❌ Error inserting battery data: {e}")
            return False
        finally:
            self.close_connection()
    
    def process_all_batteries(self, battery_configs: List[Dict[str, str]]) -> bool:
        """Process all battery files"""
        success_count = 0
        total_count = len(battery_configs)
        
        for config in battery_configs:
            mat_file = config['mat_file']
            battery_name = config['battery_name']
            
            print(f"🔄 Processing battery: {battery_name}")
            if self.insert_battery_data(mat_file, battery_name):
                success_count += 1
            else:
                print(f"❌ Failed to process {battery_name}")
        
        print(f"✅ Battery processing complete: {success_count}/{total_count} successful")
        return success_count == total_count

# Default battery configurations
DEFAULT_BATTERY_CONFIGS = [
    {"mat_file": "./Dataset/B0005.mat", "battery_name": "B0005"},
    {"mat_file": "./Dataset/B0006.mat", "battery_name": "B0006"},
    {"mat_file": "./Dataset/B0007.mat", "battery_name": "B0007"},
    {"mat_file": "./Dataset/B0018.mat", "battery_name": "B0018"},
]

def process_battery_data(battery_configs: Optional[List[Dict[str, str]]] = None) -> bool:
    """Convenience function to process battery data"""
    if battery_configs is None:
        battery_configs = DEFAULT_BATTERY_CONFIGS
    
    processor = BatteryDataProcessor()
    return processor.process_all_batteries(battery_configs)
