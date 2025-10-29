# 🌱 Green-Hydrogen-AMASQIS.AI (v2.0 under development)

## 🚀 How to Run the Project

### 1. Clone the Repository
```bash
git clone https://github.com/coderashhar/Green-Hydrogen-AMASQIS.AI.git
cd Green-Hydrogen-AMASQIS.AI
``` 

### 2. Install Dependencies 
Note: Install the backend and frontend dependencies separately.

```bash
cd backend
pip install -r requirements.txt
cd ../frontend
npm install
```

### 3. Set up Environment Variables
Create a `.env` file in the backend folder with the following variables:

```env
SECRET_KEY
JWT_SECRET_KEY
JWT_EXPIRY_MINUTES
``` 

### 4. Run the Backend server
```bash
cd backend
uvicorn api_call:app --reload 
```

### 5. Run the Frontend app
```bash
cd frontend
npm run dev
```

### Optional: View Database using MongoDB Shell (Mongosh)
```bash
mongosh 
show dbs
use GreenHydrogen
show collections
db.<-collection_name->.find().pretty()
```
