from pymongo import MongoClient, DESCENDING
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException, Request, UploadFile, File,Response, Depends
from pymongo import MongoClient, DESCENDING
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from jose import jwt
from datetime import datetime, timedelta
from cryptography.fernet import Fernet
from dotenv import load_dotenv
import os
import re
import uuid
import shutil
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
import asyncio
import threading
from predict_add import RenewableEnergyPredictor

from battery_data import process_battery_data
from site_data import process_site_data

MODEL_PATH = "best_feasibility_model.pkl"

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

load_dotenv()
SECRET_KEY = os.getenv("SECRET_KEY")
JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")
JWT_EXPIRY_MINUTES = int(os.getenv("JWT_EXPIRY_MINUTES", "60"))

fernet = Fernet(SECRET_KEY.encode()) 

client = MongoClient('localhost', 27017)
db = client['GreenHydrogen']
users_col = db["users"]

collections = [
    db['B0005'],
    db['B0006'],
    db['B0007'],
    db['B0018']
]

class UserRegister(BaseModel):
    username: str
    password: str

class UserLogin(BaseModel):
    username: str
    password: str

FIXED_LIMIT = 10

def is_valid_username(username: str) -> bool:
    return re.fullmatch(r"[a-zA-Z0-9]{4,20}", username) is not None

def is_valid_password(password: str) -> bool:
    return (
        len(password) >= 8 and
        re.search(r"[A-Z]", password) and
        re.search(r"[a-z]", password) and
        re.search(r"\d", password) and
        re.search(r"[^A-Za-z0-9]", password)
    )

def get_column_data_from_all_collections(column_name):
    combined_data = []
    for collection in collections:
        cursor = collection.find({}, {column_name: 1, '_id': 0}).limit(FIXED_LIMIT)
        column_values = [doc[column_name] for doc in cursor if column_name in doc]
        combined_data.append(column_values)
    return combined_data

def create_jwt_token(data: dict):
    expiry = datetime.utcnow() + timedelta(minutes=JWT_EXPIRY_MINUTES)
    data.update({"exp": expiry})
    return jwt.encode(data, JWT_SECRET_KEY, algorithm="HS256")

def encrypt_password(password: str) -> str:
    return fernet.encrypt(password.encode()).decode()

def decrypt_password(token: str) -> str:
    return fernet.decrypt(token.encode()).decode()

def run_data_processing():
    """Run data processing in a separate thread"""
    def process_data():
        print("🔄 Starting data processing...")
        
        # Process battery data
        battery_success = process_battery_data()
        
        # Process site data
        site_success = process_site_data()
        
        if battery_success and site_success:
            print("✅ All data processing completed successfully")
        else:
            print("⚠️ Some data processing failed")
    
    # Run in a separate thread to avoid blocking
    thread = threading.Thread(target=process_data, daemon=True)
    thread.start()
    return thread

@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 Starting FastAPI application...")
    
    # Start data processing in background
    processing_thread = run_data_processing()
    
    # Create default users
    default_users = [
        {"username": "adminuser", "password": "Admin@1234"},
        {"username": "regularuser", "password": "User@1234"},
    ]

    for user in default_users:
        if not users_col.find_one({"username": user["username"]}):
            if is_valid_username(user["username"]) and is_valid_password(user["password"]):
                encrypted_pw = fernet.encrypt(user["password"].encode()).decode()
                users_col.insert_one({
                    "username": user["username"],
                    "password": encrypted_pw
                })
                print(f"✅ Default user '{user['username']}' added.")
            else:
                print(f"⚠️ Skipping invalid default user '{user['username']}'")
        else:
            print(f"ℹ️ User '{user['username']}' already exists.")

    print("✅ Application startup complete")
    
    # Start the app
    yield

    # Cleanup on shutdown
    print("🔄 Shutting down application...")
    if processing_thread.is_alive():
        print("⏳ Waiting for data processing to complete...")
        processing_thread.join(timeout=10)
    
    print("✅ App shutdown complete")

# Initialize FastAPI with lifespan
app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Your existing endpoints remain the same
@app.get("/")
def root():
    return {"message": "Battery Data API (multi-collection, 10 rows per collection)"}

@app.get("/voltage_measured")
def voltage_measured():
    return get_column_data_from_all_collections("voltage_measured")

@app.get("/current_measured")
def current_measured():
    return get_column_data_from_all_collections("current_measured")

@app.get("/temperature_measured")
def temperature_measured():
    return get_column_data_from_all_collections("temperature_measured")

@app.get("/current_load")
def current_load():
    return get_column_data_from_all_collections("current_load")

@app.get("/voltage_load")
def voltage_load():
    return get_column_data_from_all_collections("voltage_load")

@app.get("/capacity")
def capacity():
    return get_column_data_from_all_collections("capacity")

@app.get("/time")
def time():
    return get_column_data_from_all_collections("time")

@app.get("/cycle_number")
def cycle_number():
    return get_column_data_from_all_collections("cycle_number")

@app.get("/ambient_temperature")
def ambient_temperature():
    return get_column_data_from_all_collections("ambient_temperature")

@app.get("/datetime")
def datetime_values():
    return get_column_data_from_all_collections("datetime")

@app.get("/get_sites")
def get_sites():
    collection = db["city_energy_data"]
    cursor = collection.find(
        {},
        {
            "_id": 0,
            "City": 1,
            "Latitude": 1,
            "Longitude": 1,
            "Solar_Irradiance_kWh/m²/day": 1,
            "Temperature_C": 1,
            "Wind_Speed_m/s":1,
            "PV_Power_kW": 1,
            "Wind_Power_kW": 1,
            "Electrolyzer_Efficiency_%": 1,
            "Hydrogen_Production_kg/day":1,
            "Desalination_Power_kW":1,
            "System_Efficiency_%": 1,
            "Feasibility_Score":1,
            "city_name": 1
        }
    ).sort("Feasibility_Score", DESCENDING).limit(50)

    data = list(cursor)

    return {
        "columns": [
            "City",
            "Latitude",
            "Longitude",
            "Solar_Irradiance_kWh/m²/day",
            "Temperature_C",
            "Wind_Speed_m/s",
            "PV_Power_kW",
            "Wind_Power_kW",
            "Electrolyzer_Efficiency_%",
            "Hydrogen_Production_kg/day",
            "Desalination_Power_kW",
            "System_Efficiency_%",
            "Feasibility_Score",
            "city_name"
        ],
        "data": data
    }

@app.post("/register")
def register(user: UserRegister):
    if not is_valid_username(user.username):
        raise HTTPException(status_code=400, detail="Invalid username. Must be alphanumeric, 4-20 chars.")
    if not is_valid_password(user.password):
        raise HTTPException(
            status_code=400,
            detail="Password must be at least 8 characters long and include uppercase, lowercase, number, and special character."
        )

    users_col = db["users"]
    if users_col.find_one({"username": user.username}):
        raise HTTPException(status_code=400, detail="Username already exists")

    encrypted_pw = encrypt_password(user.password)
    users_col.insert_one({
        "username": user.username,
        "password": encrypted_pw
    })
    return {"message": "User registered successfully"}

@app.post("/login")
def login(user: UserLogin, response: Response):
    users_col = db["users"]
    db_user = users_col.find_one({"username": user.username})

    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid username or password")

    try:
        decrypted_pw = decrypt_password(db_user["password"])
    except Exception:
        raise HTTPException(status_code=500, detail="Error decrypting password")

    if user.password != decrypted_pw:
        raise HTTPException(status_code=401, detail="Invalid username or password")

    token = create_jwt_token({"sub": user.username})
    response.set_cookie(key="access_token", value=token, httponly=True)

    return {"message": "Login successful", "token": token}

@app.post("/predict")
async def predict_from_csv(file: UploadFile = File(...)):
    try:
        # Save the uploaded file to a temporary location
        file_ext = file.filename.split(".")[-1]
        temp_filename = f"{uuid.uuid4()}.{file_ext}"
        file_path = os.path.join(UPLOAD_DIR, temp_filename)
        
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Initialize predictor and make predictions
        predictor = RenewableEnergyPredictor(MODEL_PATH)
        inserted_ids = predictor.process_csv_and_predict(file_path)
        predictor.close_connection()

        # Optionally delete the uploaded file
        os.remove(file_path)

        return JSONResponse(content={"inserted_ids": [str(_id) for _id in inserted_ids]})
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
