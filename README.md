# Weather App Project

A simple and attractive weather application that allows users to search for a location and view the current weather along with the forecast.

## Features
- Search for any city or location.
- Display current weather details (temperature, humidity, wind, etc.).
- Show 3-day weather forecast.
- Responsive UI with smooth animations.

## Setup Instructions

1. **Clone the repository:**
   git clone https://github.com/BALA9605/Weather-API-service.git
   cd Weather-API-service
   cd WEATHER-APP
2. **Install dependencies:**
   npm install
3. **Run the project:**
   npm start

**Approches**

Built using React.js for the frontend.

Components are structured for reusability:

    WeatherSearch – handles location input and search.

    WeatherCurrent – displays current weather.

    WeatherForecast – displays upcoming forecast.

Used CSS to make the UI attractive and responsive.

Health check endpoint /health added to monitor server status.

Basic logging implemented using morgan.

**Screenshots**

![Search Feature](./screenshots/Screenshot.png)
![Search Feature](./screenshots/Screenshot2.png)
