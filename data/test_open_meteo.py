import requests
import json

def test_open_meteo_historical():
    url = "https://archive-api.open-meteo.com/v1/archive"
    params = {
        "latitude": 12.9716,
        "longitude": 77.5946,
        "start_date": "2023-01-01",
        "end_date": "2023-01-02",
        "hourly": ["temperature_2m", "precipitation"]
    }
    print(f"Fetching historical data for Bengaluru...")
    response = requests.get(url, params=params)
    if response.status_code == 200:
        data = response.json()
        print("API Connectivity: OK")
        print(f"Timezone: {data.get('timezone')}")
        print(f"Hourly fields available: {list(data.get('hourly', {}).keys())}")
    else:
        print(f"API Failed: {response.status_code}")
        print(response.text)

if __name__ == "__main__":
    test_open_meteo_historical()
