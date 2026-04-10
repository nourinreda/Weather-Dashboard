let apiKeyOpenweathermap = "d9efeb17eebe7560f8e9100f4100c6e3";
let apiKeyWeatherapi = "4de1583ee7e64e2d8b9190459261302";

function getWeatherByCity(input, callback) {
  var xhr = new XMLHttpRequest();

  xhr.open(
    "GET",
    `https://api.openweathermap.org/data/2.5/weather?${input}&appid=${apiKeyOpenweathermap}&units=metric`,
    true,
  );

  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      var data = JSON.parse(xhr.responseText);

      if (callback === renderCurrentWeather) {
        setCurrentCity(data.name);
      }

      callback(data);
    } else if (xhr.readyState === 4 && xhr.status !== 200) {
      alert("Unable to retrieve weather data for the specified location.");
    }
  };

  xhr.send();
}

function getWeatherForeCast(input) {
  var xhr = new XMLHttpRequest();
  xhr.open(
    "GET",
    `https://api.weatherapi.com/v1/forecast.json?key=${apiKeyWeatherapi}&q=${input}&days=7`,
    true,
  );
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      var forecastData = JSON.parse(xhr.responseText);
      console.log(forecastData);
      renderForecast(forecastData);
      renderChanceOfRain(forecastData);
    } else if (xhr.readyState === 4 && xhr.status !== 200) {
      alert("Unable to retrieve forecast data for the specified location.");
    }
  };

  xhr.send();
}

function GetSuggestions(input) {
  var xhr = new XMLHttpRequest();
  xhr.open(
    "GET",
    `https://api.weatherapi.com/v1/search.json?key=${apiKeyWeatherapi}&q=${input}`,
    true,
  );
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      let cites = JSON.parse(xhr.responseText);
      console.log(cites);
      renderSuggestions(cites);
    }
  };

  xhr.send();
}

function getAirPollution(input, callback) {
  var xhr = new XMLHttpRequest();

  xhr.open(
    "GET",
    `https://api.openweathermap.org/data/2.5/air_pollution?${input}&appid=${apiKeyOpenweathermap}`,
    true,
  );

  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      renderAirUI(data);
    }
  };

  xhr.send();
}

// https://api.weatherapi.com/v1/forecast.json?key=4de1583ee7e64e2d8b9190459261302&q=London&days=7

// next 5 days =>  https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=7a64c0b3183c828beb9fd7eb4818a589&units=metric
// air pollution => https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=7a64c0b3183c828beb9fd7eb4818a589
