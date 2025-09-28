import axios from "axios";

export async function fetchForecastOpenWeather(location, days) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${location}&appid=${process.env.OPENWEATHER_API_KEY}&units=metric`;
  const { data } = await axios.get(url);
  const daily = [];
  for (let i = 0; i < days; i++) {
    if (data.list[i * 8]) {
      daily.push({
        date: data.list[i * 8].dt_txt.split(" ")[0],
        temp: data.list[i * 8].main.temp,
        windSpeed: data.list[i * 8].wind.speed,
      });
    }
  }
  return daily;
}
