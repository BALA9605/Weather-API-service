import React from "react";
import "./WeatherForecast.css";
import sunnyIcon from "../../../icons/sun.png";
import rainyIcon from "../../../icons/rainy.png";
import cloudyIcon from "../../../icons/cloud.png";
import stormIcon from "../../../icons/storm.png";
import snowIcon from "../../../icons/snow.png";

export default function WeatherForecast({ forecast }) {
  const getWeatherIcon = (condition) => {
    switch (condition?.toLowerCase()) {
      case "sunny":
        return sunnyIcon;
      case "rainy":
        return rainyIcon;
      case "cloudy":
        return cloudyIcon;
      case "storm":
        return stormIcon;
      case "snow":
        return snowIcon;
      default:
        return sunnyIcon;
    }
  };

  return (
    <div className="forecast-container">
      <h5 className="forecast-title">3-Day Forecast</h5>
      <div className="forecast-scroll">
        {forecast.map((day, idx) => (
          <div key={idx} className="forecast-card">
            <h6>{day.date}</h6>
            <img
              src={getWeatherIcon(day.condition)}
              alt={day.condition}
              className="forecast-icon"
            />
            <p>{day.temp}°C</p>
            <p>{day.windSpeed} m/s</p>
          </div>
        ))}
      </div>
    </div>
  );
}
