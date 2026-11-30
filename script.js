
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const statusText = document.getElementById("status");
const cityName = document.getElementById("cityName");
const temperatureEl = document.getElementById("temperature");
const conditionEl = document.getElementById("condition");

searchBtn.addEventListener("click", function () {
    const city = cityInput.value.trim();

    if (city === "") {
        statusText.textContent = "Please enter a city";
        return;
    }

    statusText.textContent = "Loading...";

    const url =
        "https://geocoding-api.open-meteo.com/v1/search?name=" +
        encodeURIComponent(city) + "&count=1";

    fetch(url)
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Location request failed");
            }
            return response.json();
        })
        .then(function (data) {
            if (!data.results || data.results.length === 0) {
                throw new Error("City not found");
            }

            const location = data.results[0];

            const weatherUrl =
                "https://api.open-meteo.com/v1/forecast?latitude=" +
                location.latitude +
                "&longitude=" + location.longitude +
                "&current=temperature_2m,weather_code";

            return fetch(weatherUrl);
        })
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Weather request failed");
            }
            return response.json();
        })
        .then(function (data) {
            const temperature = data.current.temperature_2m;
            const weatherCode = data.current.weather_code;

            // Convert weather codes into readable descriptions
            const weatherDescriptions = {
                0: "Clear sky",
                1: "Mainly clear",
                2: "Partly cloudy",
                3: "Overcast",
                45: "Fog",
                48: "Freezing fog",
                51: "Light drizzle",
                53: "Moderate drizzle",
                55: "Dense drizzle",
                56: "Light freezing drizzle",
                57: "Dense freezing drizzle",
                61: "Light rain",
                63: "Moderate rain",
                65: "Heavy rain",
                66: "Light freezing rain",
                67: "Heavy freezing rain",
                71: "Light snowfall",
                73: "Moderate snowfall",
                75: "Heavy snowfall",
                77: "Snow grains",
                80: "Light rain showers",
                81: "Moderate rain showers",
                82: "Violent rain showers",
                85: "Light snow showers",
                86: "Heavy snow showers",
                95: "Thunderstorm",
                96: "Thunderstorm with slight hail",
                99: "Thunderstorm with heavy hail"
            };

            const weatherCondition =
                weatherDescriptions[weatherCode] || "Unknown";

            cityName.textContent = "City: " + city;
            temperatureEl.textContent =
                "Temperature: " + temperature + "°C";
            conditionEl.textContent =
                "Condition: " + weatherCondition;

            statusText.textContent = "";

            cityInput.value = "";
            cityInput.focus();
        })
        .catch(function (error) {
            console.log(error);
            statusText.textContent = "Could not find weather data";

            cityName.textContent = "";
            temperatureEl.textContent = "";
            conditionEl.textContent = "";
        });
});

cityInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        searchBtn.click();
    }
});
