/**
 * Weather Forecast Dashboard Template
 * 
 * Usage: Replace the WEATHER_DATA constant with actual data from weather_report.py,
 * then save as a .jsx file for rendering.
 * 
 * This template is referenced by SKILL.md - Claude should copy this template,
 * inject real data, and output as a .jsx artifact.
 */

import { useState } from "react";

// ===== REPLACE THIS WITH REAL DATA FROM weather_report.py =====
const WEATHER_DATA = {
  location: {
    name: "Beijing",
    country: "China",
    admin1: "Beijing",
    latitude: 39.9075,
    longitude: 116.3972,
    timezone: "Asia/Shanghai",
  },
  forecast_days: [
    {
      date: "2026-02-07",
      weekday_en: "Sat",
      weekday_zh: "周六",
      weather_code: 0,
      weather_desc: "Clear sky",
      weather_emoji: "☀️",
      temp_max: 5,
      temp_min: -3,
      apparent_temp_max: 2,
      apparent_temp_min: -7,
      precipitation_sum: 0,
      precipitation_probability: 0,
      wind_speed_max: 15,
      wind_direction: "NW/西北",
      uv_index_max: 3,
      sunrise: "2026-02-07T07:12",
      sunset: "2026-02-07T17:38",
    },
  ],
  units: { temperature: "°C", precipitation: "mm", wind_speed: "km/h" },
};
// ===== END DATA SECTION =====

const getTempColor = (temp) => {
  if (temp <= 0) return "#60a5fa";       // blue - freezing
  if (temp <= 10) return "#67e8f9";      // cyan - cold
  if (temp <= 20) return "#4ade80";      // green - comfortable
  if (temp <= 30) return "#fbbf24";      // amber - warm
  return "#f87171";                       // red - hot
};

const getUVLevel = (uv) => {
  if (uv <= 2) return { label: "Low", color: "#4ade80" };
  if (uv <= 5) return { label: "Moderate", color: "#fbbf24" };
  if (uv <= 7) return { label: "High", color: "#fb923c" };
  if (uv <= 10) return { label: "Very High", color: "#f87171" };
  return { label: "Extreme", color: "#c084fc" };
};

const getPrecipBg = (prob) => {
  if (prob >= 70) return "bg-blue-100 border-blue-300";
  if (prob >= 40) return "bg-yellow-50 border-yellow-200";
  return "bg-white border-gray-200";
};

export default function WeatherDashboard() {
  const [lang, setLang] = useState("zh");
  const data = WEATHER_DATA;
  const { location, forecast_days: days } = data;

  const labels = {
    zh: {
      title: "7日天气预报",
      feelsLike: "体感",
      precip: "降水",
      wind: "风速",
      uv: "紫外线",
      high: "最高",
      low: "最低",
      sunrise: "日出",
      sunset: "日落",
      probability: "降水概率",
      advice: "出行建议",
      toggle: "EN",
    },
    en: {
      title: "7-Day Forecast",
      feelsLike: "Feels like",
      precip: "Precip",
      wind: "Wind",
      uv: "UV Index",
      high: "High",
      low: "Low",
      sunrise: "Sunrise",
      sunset: "Sunset",
      probability: "Precip prob.",
      advice: "Travel Advice",
      toggle: "中文",
    },
  };

  const t = labels[lang];

  const getAdvice = () => {
    const rainyDays = days.filter((d) => d.precipitation_probability >= 50);
    const hotDays = days.filter((d) => d.temp_max >= 35);
    const coldDays = days.filter((d) => d.temp_min <= 0);
    const highUV = days.filter((d) => d.uv_index_max >= 6);

    const tips = [];
    if (lang === "zh") {
      if (rainyDays.length > 0) tips.push(`🌂 有${rainyDays.length}天可能下雨，记得带伞`);
      if (coldDays.length > 0) tips.push(`🧣 有${coldDays.length}天气温降到零下，注意保暖`);
      if (hotDays.length > 0) tips.push(`🧴 有${hotDays.length}天高温超35°C，注意防暑`);
      if (highUV.length > 0) tips.push(`😎 有${highUV.length}天紫外线较强，建议防晒`);
      if (tips.length === 0) tips.push("✅ 本周天气总体不错，适合出行！");
    } else {
      if (rainyDays.length > 0) tips.push(`🌂 ${rainyDays.length} day(s) with rain likely — bring an umbrella`);
      if (coldDays.length > 0) tips.push(`🧣 ${coldDays.length} day(s) below freezing — bundle up`);
      if (hotDays.length > 0) tips.push(`🧴 ${hotDays.length} day(s) above 35°C — stay hydrated`);
      if (highUV.length > 0) tips.push(`😎 ${highUV.length} day(s) with high UV — wear sunscreen`);
      if (tips.length === 0) tips.push("✅ Looking good this week — great for outdoor activities!");
    }
    return tips;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              📍 {location.name}
              {location.admin1 && location.admin1 !== location.name
                ? `, ${location.admin1}`
                : ""}
              {location.country ? `, ${location.country}` : ""}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {t.title} · {location.timezone} · ({location.latitude.toFixed(2)}°, {location.longitude.toFixed(2)}°)
            </p>
          </div>
          <button
            onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            className="px-3 py-1 bg-white rounded-full shadow text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            {t.toggle}
          </button>
        </div>

        {/* Advice Banner */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-600 mb-2">{t.advice}</h3>
          <div className="space-y-1">
            {getAdvice().map((tip, i) => (
              <p key={i} className="text-sm text-gray-700">{tip}</p>
            ))}
          </div>
        </div>

        {/* Forecast Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {days.map((day, i) => {
            const uvInfo = getUVLevel(day.uv_index_max);
            const isToday = i === 0;
            return (
              <div
                key={day.date}
                className={`rounded-xl shadow-sm p-4 border transition-all hover:shadow-md ${
                  isToday
                    ? "bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200 ring-2 ring-blue-100"
                    : getPrecipBg(day.precipitation_probability)
                }`}
              >
                {/* Date header */}
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-sm font-bold text-gray-800">
                      {lang === "zh" ? day.weekday_zh : day.weekday_en}
                    </span>
                    {isToday && (
                      <span className="ml-2 px-2 py-0.5 bg-blue-500 text-white text-xs rounded-full">
                        {lang === "zh" ? "今天" : "Today"}
                      </span>
                    )}
                    <p className="text-xs text-gray-400">{day.date}</p>
                  </div>
                  <span className="text-3xl">{day.weather_emoji}</span>
                </div>

                {/* Temperature */}
                <div className="flex items-end gap-2 mb-1">
                  <span
                    className="text-2xl font-bold"
                    style={{ color: getTempColor(day.temp_max) }}
                  >
                    {Math.round(day.temp_max)}°
                  </span>
                  <span className="text-lg text-gray-400 mb-0.5">
                    / {Math.round(day.temp_min)}°
                  </span>
                </div>
                <p className="text-xs text-gray-400 mb-3">
                  {t.feelsLike}: {Math.round(day.apparent_temp_max)}° / {Math.round(day.apparent_temp_min)}°
                </p>

                {/* Details */}
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-500">💧 {t.probability}</span>
                    <span className={`font-medium ${day.precipitation_probability >= 50 ? "text-blue-600" : "text-gray-700"}`}>
                      {day.precipitation_probability}%
                      {day.precipitation_sum > 0 ? ` (${day.precipitation_sum}mm)` : ""}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">💨 {t.wind}</span>
                    <span className="text-gray-700">{Math.round(day.wind_speed_max)} km/h {day.wind_direction.split("/")[lang === "zh" ? 1 : 0]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">☀️ {t.uv}</span>
                    <span className="font-medium" style={{ color: uvInfo.color }}>
                      {day.uv_index_max} ({lang === "zh" ? uvInfo.label : uvInfo.label})
                    </span>
                  </div>
                  {day.sunrise && (
                    <div className="flex justify-between text-gray-400 pt-1 border-t border-gray-100">
                      <span>🌅 {day.sunrise.split("T")[1]}</span>
                      <span>🌇 {day.sunset.split("T")[1]}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400 mt-4">
          Data: Open-Meteo.com (free, open-source weather API) · No API key required
        </p>
      </div>
    </div>
  );
}
