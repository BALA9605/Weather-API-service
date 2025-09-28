export function mergeWeatherData(data1, data2) {
  return {
    avgTemp: ((data1.temp + data2.temp) / 2).toFixed(1),
    windSpeed: Math.round((data1.windSpeed + data2.windSpeed) / 2),
  };
}
