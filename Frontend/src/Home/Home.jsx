import React, { useState } from "react";
import WeatherCurrent from "../components/WeatherCurrent/WeatherCurrent";
import WeatherForecast from "../components/WeatherForecast/WeatherForecast";
import SearchWeather from "../components/WeatherSearch/WeatherSearch"; 
import "./Home.css";

function Home() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  return (
    <div className="home-container">
      <SearchWeather
        setCurrentWeather={setCurrentWeather}
        setForecast={setForecast}
      />

      <div className="weather-row">
        {currentWeather && (
          <div className="animate__animated animate__slideInUp">
            <WeatherCurrent weather={currentWeather} />
          </div>
        )}
        {forecast.length > 0 && (
          <div className="animate__animated animate__slideInRight">
            <WeatherForecast forecast={forecast} />
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
