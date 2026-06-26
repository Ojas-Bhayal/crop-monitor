"use client";

import { useDashboard } from "@/context/DashboardContext";
import { Sun, CloudSun, CloudRain } from "lucide-react";

const weatherIcons = {
  sun: Sun,
  "cloud-sun": CloudSun,
  "cloud-rain": CloudRain,
};

export default function WeatherWidget() {
  const { currentScenario, t } = useDashboard();
  const weather = currentScenario.weather;

  return (
    <div className="weather-widget-container">
      <div className="weather-grid">
        {weather.map((day) => {
          const IconComponent = weatherIcons[day.icon] || Sun;
          return (
            <div key={day.day} className="weather-day">
              <div className="weather-day-label">{t?.[day.day.toLowerCase()] || day.day}</div>
              <div className="weather-icon">
                <IconComponent size={24} />
              </div>
              <div className="weather-temp">
                {day.tempHigh}°
                <span className="weather-temp-low"> / {day.tempLow}°</span>
              </div>
              <div className="weather-precip">💧 {day.precipitation}%</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
