import React from "react";
import "./WeatherCurrent.css";
import { MapPin } from "lucide-react";
import "animate.css";

import sunnyIcon from "../../../icons/sun.png";
import rainyIcon from "../../../icons/rainy.png";
import cloudyIcon from "../../../icons/cloud.png";
import stormIcon from "../../../icons/storm.png";
import snowIcon from "../../../icons/snow.png";

export default function WeatherCurrent({ weather }) {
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
    <div className="weather-card current ">
      <div className="weather-header">
        <h5 className="location ">
          <span>
            <MapPin size={25} className="mb-3 text-white m-2" />
          </span>
          {weather.location}
        </h5>
        <p>Current Location</p>
      </div>

      <div className="weather-details">
        <div className="detail">
          <img
            src={getWeatherIcon(weather.condition)}
            alt={weather.condition}
            className="weather-icon"
          />
          <h2 className="temp">{weather.temperature ?? "—"}°</h2>
          <p>Temperature</p>
        </div>
        <div className="details">
          <h4 className="temp">{weather.windSpeed ?? "—"} m/s</h4>
          <p>Wind Speed</p>
        </div>
        <div className="badge">{weather.fromCache ? "From Cache" : "Live"}</div>
      </div>
    </div>
  );
}
