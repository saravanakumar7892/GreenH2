import requests

url = "http://127.0.0.1:8000/api/predict"

payload = {
    "u_one": 0.67000,
    "u_two": 0.66300,
    "u_three": 0.66400,
    "u_four": 0.66200,
    "u_five": 0.65800,
    "u_total": 3.31700,
    "current_density": 0.70164,
    "current": 70.16400,
    "temp_hydro_inlet": 25.93000,
    "temp_hydro_outlet": 38.88900,
    "temp_air_inlet": 41.91800,
    "temp_air_outlet": 51.50300,
    "temp_water_inlet": 53.80600,
    "temp_water_outlet": 55.50200,
    "pressure_air_inlet": 1302.20400,
    "pressure_air_outlet": 1269.60200,
    "pressure_hydrogen_inlet": 1305.31900,
    "pressure_hydrogen_outlet": 1292.48900,
    "flow_rate_hydrogen_inlet": 4.79900,
    "flow_rate_hydrogen_outlet": 2.11500,
    "flow_rate_air_inlet": 23.03800,
    "flow_rate_air_outlet": 21.33100,
    "flow_rate_water": 2.02000,
    "relative_humidity": 48.90400
}

response = requests.post(url, json=payload)

print("Status Code:", response.status_code)
print("Response JSON:", response.json())
