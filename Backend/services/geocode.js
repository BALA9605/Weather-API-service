import axios from "axios";

export async function geocodeLocation(query) {
  const url = `http://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${process.env.OPENWEATHER_API_KEY}`;
  const { data } = await axios.get(url);
  return data.map((item) => ({
    name: item.name,
    lat: item.lat,
    lon: item.lon,
    country: item.country,
  }));
}
