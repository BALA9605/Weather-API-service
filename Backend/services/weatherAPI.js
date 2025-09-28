import axios from "axios";

export async function fetchWeatherAPI(location) {
  const url = `https://api.weatherapi.com/v1/current.json?key=${process.env.WEATHERAPI_KEY}&q=${location}`;
  const { data } = await axios.get(url);
  return {
    temp: data.current.temp_c,
    windSpeed: data.current.wind_kph / 3.6,
  };
}
