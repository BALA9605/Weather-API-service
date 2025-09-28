import express from "express";
import { fetchOpenWeather } from "../services/openweather.js";
import { fetchWeatherAPI } from "../services/weatherAPI.js";
import { fetchForecastOpenWeather } from "../services/forecast.js";
import { mergeWeatherData } from "../services/merge.js";
import { cacheGet, cacheSet } from "../utils/cache.js";

const router = express.Router();

router.get("/current", async (req, res) => {
  try {
    const { location } = req.query;
    if (!location) return res.status(400).json({ error: "Location required" });

    const cacheKey = `current_${location.toLowerCase()}`;
    const cached = cacheGet(cacheKey);
    if (cached) return res.json(cached);

    const [open, weatherApi] = await Promise.all([
      fetchOpenWeather(location),
      fetchWeatherAPI(location),
    ]);

    const merged = mergeWeatherData(open, weatherApi);

    const response = {
      location,
      temperature: merged.avgTemp,
      windSpeed: merged.windSpeed,
      fromCache: false,
    };

    cacheSet(cacheKey, response);
    res.json(response);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch weather" });
  }
});

router.get("/forecast", async (req, res) => {
  try {
    const { location, days } = req.query;
    if (!location || !days)
      return res.status(400).json({ error: "Location & days required" });

    const cacheKey = `forecast_${location.toLowerCase()}_${days}`;
    const cached = cacheGet(cacheKey);
    if (cached) return res.json(cached);

    const forecastData = await fetchForecastOpenWeather(
      location,
      parseInt(days)
    );

    cacheSet(cacheKey, forecastData);
    res.json(forecastData);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch forecast" });
  }
});

export default router;
