#!/usr/bin/env python3
"""
Weather Forecaster - Fetch 7-day weather forecast using Open-Meteo API (free, no API key needed).

Usage:
    python3 weather_report.py "Beijing"
    python3 weather_report.py "东京"
    python3 weather_report.py "Melbourne, Australia"
"""

import sys
import json
import urllib.request
import urllib.parse
from datetime import datetime

WEATHER_CODES = {
    0: ("Clear sky", "☀️"),
    1: ("Mainly clear", "🌤️"),
    2: ("Partly cloudy", "⛅"),
    3: ("Overcast", "☁️"),
    45: ("Fog", "🌫️"),
    48: ("Depositing rime fog", "🌫️"),
    51: ("Light drizzle", "🌦️"),
    53: ("Moderate drizzle", "🌦️"),
    55: ("Dense drizzle", "🌦️"),
    56: ("Light freezing drizzle", "🌧️❄️"),
    57: ("Dense freezing drizzle", "🌧️❄️"),
    61: ("Slight rain", "🌧️"),
    63: ("Moderate rain", "🌧️"),
    65: ("Heavy rain", "🌧️"),
    66: ("Light freezing rain", "🌧️❄️"),
    67: ("Heavy freezing rain", "🌧️❄️"),
    71: ("Slight snowfall", "🌨️"),
    73: ("Moderate snowfall", "🌨️"),
    75: ("Heavy snowfall", "🌨️"),
    77: ("Snow grains", "🌨️"),
    80: ("Slight rain showers", "🌧️"),
    81: ("Moderate rain showers", "🌧️"),
    82: ("Violent rain showers", "🌧️"),
    85: ("Slight snow showers", "🌨️"),
    86: ("Heavy snow showers", "🌨️"),
    95: ("Thunderstorm", "⛈️"),
    96: ("Thunderstorm with slight hail", "⛈️🧊"),
    99: ("Thunderstorm with heavy hail", "⛈️🧊"),
}

WEEKDAYS_EN = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
WEEKDAYS_ZH = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"]

WIND_DIRECTIONS = [
    (0, "N/北"), (22.5, "NNE/北东北"), (45, "NE/东北"), (67.5, "ENE/东东北"),
    (90, "E/东"), (112.5, "ESE/东东南"), (135, "SE/东南"), (157.5, "SSE/南东南"),
    (180, "S/南"), (202.5, "SSW/南西南"), (225, "SW/西南"), (247.5, "WSW/西西南"),
    (270, "W/西"), (292.5, "WNW/西西北"), (315, "NW/西北"), (337.5, "NNW/北西北"),
]


def get_wind_direction(degrees):
    """Convert wind direction degrees to compass direction."""
    if degrees is None:
        return "N/A"
    for i, (angle, name) in enumerate(WIND_DIRECTIONS):
        next_angle = WIND_DIRECTIONS[(i + 1) % len(WIND_DIRECTIONS)][0]
        if next_angle == 0:
            next_angle = 360
        if angle <= degrees < next_angle:
            return name
    return WIND_DIRECTIONS[0][1]


def fetch_url(url):
    """Fetch URL and return parsed JSON."""
    req = urllib.request.Request(url, headers={"User-Agent": "WeatherForecaster/1.0"})
    with urllib.request.urlopen(req, timeout=10) as resp:
        return json.loads(resp.read().decode("utf-8"))


def geocode(location):
    """Convert location name to coordinates using Open-Meteo Geocoding API."""
    # Try English first, then Chinese
    for lang in ["en", "zh"]:
        encoded = urllib.parse.quote(location)
        url = f"https://geocoding-api.open-meteo.com/v1/search?name={encoded}&count=5&language={lang}"
        try:
            data = fetch_url(url)
            if "results" in data and len(data["results"]) > 0:
                result = data["results"][0]
                return {
                    "name": result.get("name", location),
                    "country": result.get("country", ""),
                    "admin1": result.get("admin1", ""),
                    "latitude": result["latitude"],
                    "longitude": result["longitude"],
                    "timezone": result.get("timezone", "auto"),
                }
        except Exception:
            continue

    return None


def fetch_forecast(lat, lon, timezone="auto"):
    """Fetch 7-day forecast from Open-Meteo API."""
    params = "&".join([
        f"latitude={lat}",
        f"longitude={lon}",
        "daily=weather_code,temperature_2m_max,temperature_2m_min,"
        "apparent_temperature_max,apparent_temperature_min,"
        "precipitation_sum,precipitation_probability_max,"
        "wind_speed_10m_max,wind_direction_10m_dominant,"
        "uv_index_max,sunrise,sunset",
        f"timezone={urllib.parse.quote(timezone)}",
        "forecast_days=7",
    ])
    url = f"https://api.open-meteo.com/v1/forecast?{params}"
    return fetch_url(url)


def build_report(location_info, forecast_data):
    """Build structured weather report."""
    daily = forecast_data["daily"]
    days = []

    for i in range(len(daily["time"])):
        date_str = daily["time"][i]
        dt = datetime.strptime(date_str, "%Y-%m-%d")
        weekday_idx = dt.weekday()

        weather_code = daily["weather_code"][i]
        desc, emoji = WEATHER_CODES.get(weather_code, ("Unknown", "❓"))

        days.append({
            "date": date_str,
            "weekday_en": WEEKDAYS_EN[weekday_idx],
            "weekday_zh": WEEKDAYS_ZH[weekday_idx],
            "weather_code": weather_code,
            "weather_desc": desc,
            "weather_emoji": emoji,
            "temp_max": daily["temperature_2m_max"][i],
            "temp_min": daily["temperature_2m_min"][i],
            "apparent_temp_max": daily["apparent_temperature_max"][i],
            "apparent_temp_min": daily["apparent_temperature_min"][i],
            "precipitation_sum": daily["precipitation_sum"][i],
            "precipitation_probability": daily["precipitation_probability_max"][i],
            "wind_speed_max": daily["wind_speed_10m_max"][i],
            "wind_direction": get_wind_direction(daily["wind_direction_10m_dominant"][i]),
            "wind_direction_degrees": daily["wind_direction_10m_dominant"][i],
            "uv_index_max": daily["uv_index_max"][i],
            "sunrise": daily["sunrise"][i] if daily.get("sunrise") else None,
            "sunset": daily["sunset"][i] if daily.get("sunset") else None,
        })

    return {
        "location": {
            "name": location_info["name"],
            "country": location_info["country"],
            "admin1": location_info["admin1"],
            "latitude": location_info["latitude"],
            "longitude": location_info["longitude"],
            "timezone": forecast_data.get("timezone", ""),
        },
        "generated_at": datetime.now().isoformat(),
        "forecast_days": days,
        "units": {
            "temperature": "°C",
            "precipitation": "mm",
            "wind_speed": "km/h",
            "uv_index": "UV Index",
        },
    }


def main():
    if len(sys.argv) < 2:
        print(json.dumps({"error": "Usage: python3 weather_report.py <location>"}))
        sys.exit(1)

    location = sys.argv[1]

    # Step 1: Geocode
    location_info = geocode(location)
    if not location_info:
        print(json.dumps({"error": f"Could not find location: {location}"}))
        sys.exit(1)

    # Step 2: Fetch forecast
    try:
        forecast_data = fetch_forecast(
            location_info["latitude"],
            location_info["longitude"],
            location_info["timezone"],
        )
    except Exception as e:
        print(json.dumps({"error": f"Failed to fetch forecast: {str(e)}"}))
        sys.exit(1)

    # Step 3: Build report
    report = build_report(location_info, forecast_data)
    print(json.dumps(report, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
