# 🌤️ Weather Forecaster — Claude Private Skill

A private Claude Skill that provides 7-day weather forecasts for any location worldwide, using free APIs with no API key required.

![Claude Skill](https://img.shields.io/badge/Claude-Skill-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![API](https://img.shields.io/badge/API-Open--Meteo-orange)

## ✨ Features

- 🌍 Query weather for any city or region worldwide
- 🇨🇳 Supports both Chinese and English location names
- 📊 Generates a beautiful interactive React weather dashboard
- 🆓 Uses [Open-Meteo](https://open-meteo.com/) — 100% free, no API key needed
- 🌡️ Detailed data: temperature, precipitation, wind, UV index, sunrise/sunset
- 👔 Smart clothing and travel advice based on forecast

## 📸 Preview

The skill generates an interactive weather dashboard like this:

```
📍 Beijing, China
┌─────────┬─────────┬─────────┬─────────┬─────────┬─────────┬─────────┐
│  Today  │  Mon    │  Tue    │  Wed    │  Thu    │  Fri    │  Sat    │
│  ☀️     │  ⛅    │  🌧️    │  ☁️     │  🌤️   │  ☀️     │  ⛅    │
│  5°/-3° │  7°/0°  │  4°/1°  │  6°/2°  │  8°/1°  │  9°/0°  │  7°/-1° │
│  0% 💧  │ 20% 💧 │ 80% 💧 │ 30% 💧 │ 10% 💧 │  5% 💧  │ 15% 💧 │
└─────────┴─────────┴─────────┴─────────┴─────────┴─────────┴─────────┘
```

## 📁 Project Structure

```
weather-forecaster/
├── SKILL.md                              # Core skill definition for Claude
├── README.md                             # This file
├── LICENSE                               # MIT License
├── .gitignore
└── scripts/
    ├── weather_report.py                 # Python script to fetch weather data
    └── weather_dashboard_template.jsx    # React visual dashboard template
```

## 🚀 Installation as Private Claude Skill

### Option 1: Claude.ai Project (Recommended)

1. Go to [claude.ai](https://claude.ai)
2. Create a new **Project**
3. Upload these files to the project:
   - `SKILL.md`
   - `scripts/weather_report.py`
   - `scripts/weather_dashboard_template.jsx`
4. Make sure **Network access** is enabled in project settings
5. Start a new conversation and ask about the weather!

### Option 2: Claude Code

If using Claude Code, place the files under your project's `.claude/skills/` directory:

```bash
git clone https://github.com/YOUR_USERNAME/weather-forecaster.git
cp -r weather-forecaster/ your-project/.claude/skills/weather-forecaster/
```

## 💬 Usage Examples

Once installed, ask Claude in your project:

| Prompt | What it does |
|--------|-------------|
| `北京未来一周天气怎么样？` | 7-day forecast for Beijing in Chinese |
| `What's the weather in Tokyo next week?` | 7-day forecast for Tokyo in English |
| `我下周去墨尔本旅游，需要带什么衣服？` | Forecast + clothing advice for Melbourne |
| `London weather forecast` | 7-day forecast for London |
| `巴黎和罗马这周哪个天气好？` | Compare weather between two cities |

## 🔧 Technical Details

### APIs Used

| API | Purpose | Cost |
|-----|---------|------|
| [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) | Convert location names → coordinates | Free |
| [Open-Meteo Forecast](https://open-meteo.com/en/docs) | 7-day weather forecast data | Free |

### Data Points

The forecast includes:
- **Temperature**: Max/Min + apparent (feels like) temperatures
- **Precipitation**: Probability (%) and total amount (mm)
- **Wind**: Speed (km/h) and direction
- **UV Index**: With risk level classification
- **Sun**: Sunrise and sunset times
- **Weather Code**: WMO standard codes with emoji mapping

### Weather Codes

| Emoji | Condition |
|-------|-----------|
| ☀️ | Clear sky |
| 🌤️ | Mainly clear |
| ⛅ | Partly cloudy |
| ☁️ | Overcast |
| 🌫️ | Fog |
| 🌦️ | Drizzle |
| 🌧️ | Rain |
| 🌨️ | Snow |
| ⛈️ | Thunderstorm |

## 🔒 Privacy

This skill is designed to be **private by default**:
- Install it in a Claude.ai Project — only you (and people you invite) can access it
- If you make the GitHub repo private, only you can see the source code
- No user data is collected or stored
- All API calls go directly to Open-Meteo (no middleman)

## 🤝 Contributing

Feel free to fork and customize this skill for your own needs. Pull requests welcome!

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- [Open-Meteo](https://open-meteo.com/) for providing free weather data
- [Anthropic](https://www.anthropic.com/) for the Claude Skill platform
