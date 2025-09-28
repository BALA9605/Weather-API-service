import React, { useState } from "react";
import "./Weather.css";
import { CircleX } from "lucide-react";

export default function SearchWeather({ setCurrentWeather, setForecast }) {
  const [query, setQuery] = useState("");
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchLocations = async (q) => {
    if (!q.trim()) {
      setLocations([]);
      return;
    }
    try {
      const res = await fetch(`http://localhost:5000/locations/search?q=${q}`);
      const data = await res.json();
      setLocations(data);
    } catch (err) {
      console.error(err);
      setLocations([]);
    }
  };

  // 🌦️ Fetch weather
  const fetchWeather = async (loc) => {
    if (!loc.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(
        `http://localhost:5000/weather/current?location=${loc}`
      );
      const data = await res.json();
      setCurrentWeather(data);

      const resForecast = await fetch(
        `http://localhost:5000/weather/forecast?location=${loc}&days=3`
      );
      const forecastData = await resForecast.json();
      setForecast(forecastData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      setLocations([]);
    }
  };

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search location & get weather..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          searchLocations(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            fetchWeather(query);
          }
        }}
      />
      {query && (
        <CircleX
          className="clear-btn"
          onClick={() => {
            setQuery("");
            searchLocations("");
          }}
        />
      )}
      <button
        className="btn"
        onClick={() => fetchWeather(query)}
        disabled={loading}
      >
        {loading ? "Fetching..." : "Get Weather"}
      </button>

      {locations.length > 0 && (
        <ul className="dropdown">
          {locations.map((loc, idx) => (
            <li
              key={idx}
              onClick={() => {
                setQuery(loc.name);
                fetchWeather(loc.name);
              }}
            >
              {loc.name}, {loc.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
