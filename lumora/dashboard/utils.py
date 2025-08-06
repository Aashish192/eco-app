import requests
from .models import Carbon_emmision, GHGEmission

IQAIR_API_KEY = "bfd66c63-9f4a-4837-8461-4fb95f244229"
OPENWEATHER_API_KEY = "0a1405495a7cba0f8511f634672fa980"

def fetch_aqi_iqair(lat, lon):
    url = "https://api.airvisual.com/v2/nearest_city"
    params = {"lat": lat, "lon": lon, "key": IQAIR_API_KEY}
    res = requests.get(url, params=params)
    if res.status_code == 200:
        data = res.json()
        if data.get("status") == "success":
            pollution = data.get("data", {}).get("current", {}).get("pollution", {})
            aqi = pollution.get("aqius", 0)
            return aqi
    return 0

def fetch_air_pollution_openweather(lat, lon):
    url = "http://api.openweathermap.org/data/2.5/air_pollution"
    params = {"lat": lat, "lon": lon, "appid": OPENWEATHER_API_KEY}
    res = requests.get(url, params=params)
    if res.status_code == 200:
        data = res.json()
        if "list" in data and len(data["list"]) > 0:
            components = data["list"][0].get("components", {})
            pm25 = components.get("pm2_5", 0)
            pm10 = components.get("pm10", 0)
            no2 = components.get("no2", 0)
            so2 = components.get("so2", 0)
            o3 = components.get("o3", 0)
            co = components.get("co", 0)
            return pm25, pm10, no2, so2, o3, co
    return 0, 0, 0, 0, 0, 0



def fetch_environment_data(city_name):
    # 1. Get weather + coords from OpenWeatherMap
    weather_res = requests.get(
        "https://api.openweathermap.org/data/2.5/weather",
        params={"q": city_name, "appid": OPENWEATHER_API_KEY, "units": "metric"},
    )
    if weather_res.status_code != 200:
        raise Exception(f"OpenWeatherMap API error: {weather_res.status_code} - {weather_res.text}")
    
    weather_json = weather_res.json()

    temperature = weather_json["main"]["temp"]
    humidity = weather_json["main"]["humidity"]
    pressure = weather_json["main"]["pressure"]
    visibility = weather_json.get("visibility", 0)  # in meters
    wind_speed = weather_json.get("wind", {}).get("speed", 0)  # in m/s

    lat = weather_json["coord"]["lat"]
    lon = weather_json["coord"]["lon"]

    # 2. Get detailed air pollution data from OpenWeatherMap
    pm25, pm10, no2, so2, o3, co = fetch_air_pollution_openweather(lat, lon)
    
    # 3. Get AQI from IQAir API
    aqi = fetch_aqi_iqair(lat, lon)

    # 4. Get CO2 and GHG emission data for the city from DB
    co2 = Carbon_emmision.objects.filter(city__name__iexact=city_name).order_by('-year').first()
    ghg = GHGEmission.objects.filter(city__name__iexact=city_name).order_by('-year').first()

    return {
        "city": city_name,
        "aqi": aqi,
        "temperature": temperature,
        "humidity": humidity,
        "pressure": pressure,
        "visibility": visibility,
        "wind_speed": wind_speed,
        "co2_emission_tonnes": co2.co2_emission_tonnes if co2 else None,
        "co2_year": co2.year if co2 else None,
        "ghg_emission_tonnes": ghg.ghg_emission_tonnes if ghg else None,
        "ghg_year": ghg.year if ghg else None,
    }
