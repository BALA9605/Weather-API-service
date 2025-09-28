import axios from "axios";

export async function fetchOpenWeather(location) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;
  const { data } = await axios.get(url);
  return {
    temp: data.main.temp,
    windSpeed: data.wind?.speed ?? 0,
  };
}
