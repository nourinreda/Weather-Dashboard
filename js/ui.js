const forecastBtn = document.getElementById('forecast-btn');
const airBtn = document.getElementById('air-btn');
const locationDisplay = document.querySelector('.location-display');
const todayCard = document.querySelector('.today-card');
const forecastDays = document.querySelector(".forecast-days");
const remDays = document.querySelector('.rem-days');
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const otherCities = document.querySelector('.other-cities');
const rainPercentage = document.querySelector(".rainPercentage")
const addToFav = document.querySelector(".add-to-fav")
const favCities = document.getElementById("fav-cities")

forecastBtn.addEventListener('click', () => {
    forecastBtn.classList.add('active');
    forecastBtn.classList.remove('in-active');
    airBtn.classList.remove('active');
    airBtn.classList.add('in-active');
    
});

airBtn.addEventListener('click', () => {
    airBtn.classList.add('active');
    airBtn.classList.remove('in-active');
    forecastBtn.classList.remove('active');
    forecastBtn.classList.add('in-active');
});

function renderCurrentWeather(data) {
    let city = data.name;
    localStorage.setItem("city", city);
    var timestamp = data.dt;
    var date = new Date(timestamp * 1000);
    var dayName = date.toLocaleDateString("en-US", {
        weekday: "long"
    });

console.log(dayName);
    locationDisplay.innerHTML  = "";
    todayCard.innerHTML = "";

    locationDisplay.innerHTML += `<span id="location-name">${data.sys.country}, ${data.name}</span>`;
    todayCard.innerHTML += `    
                        <div class="today-card-header">
                            <p class="today-name">${dayName}</p>
                            <p class="today-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                        </div>

                        <div class="today-card-body">
                            <div class="today-temp-icon">
                                <p class="today-temp">${data.main.temp}°</p>
                                <p class="today-icon"><img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon" width="100"></p>
                            </div>

                        <div class="today-temp-description">

                            <div class="today-temp-description-left">
                                <p><span class = "text">Real Feel: </span> ${data.main.feels_like}°</p>
                                <p><span class = "text">Humidity: </span> ${data.main.humidity}%</p>
                                <p><span class = "text">Wind: </span> ${data.wind.speed} km/h</p>
                                <p><span class = "text">pressure: </span> ${data.main.pressure}MB</p>
                            </div>

                            <div class="today-temp-description-right">
                                <p><span class = "text">Sunrise: </span> ${new Date(data.sys.sunrise * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                                <p><span class = "text">Sunset: </span> ${new Date(data.sys.sunset * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                            </div>
                                
                            </div>
                        </div>`
}

function renderForecast(forecastData) {

    forecastDays.innerHTML = ""; 

    var days = forecastData.forecast.forecastday;

    var box = "";

    for (var i = 1; i <= 6; i++) {

        var day = days[i];

        var date = new Date(day.date);
        var dayName = date.toLocaleDateString("en-US", { weekday: "short" });

        box += `
            <div class="rem-days">
                <p class="rem-day-name">${dayName}</p>
                <p class="rem-day-icon">
                    <img src="https:${day.day.condition.icon}" alt="icon" width="80">
                </p>
                <p class="rem-day-temp">${Math.round(day.day.avgtemp_c)}°</p>
            </div>
        `;
    }

    forecastDays.innerHTML = box;
}




cityInput.addEventListener('input', function() {
        const query = cityInput.value.trim(); 
        if (query.length > 1) {
            GetSuggestions(query);
        }
    });
// 
    function renderSuggestions(cites) {
    const suggestionsList = document.getElementById('suggestions-list');
    suggestionsList.innerHTML = "";
    cites.forEach(city => {
        const listItem = document.createElement('li');
        listItem.textContent = `${city.name}, ${city.country}`; 
        listItem.addEventListener('click', () => {
            cityInput.value = "";
            getWeatherByCity(`q=${city.name}`, renderCurrentWeather);
            getWeatherForeCast(city.name);
            suggestionsList.innerHTML = "";
        });
        suggestionsList.appendChild(listItem);
    });
}

function handleSearch() { 
    var city = cityInput.value.trim();  
        if (city !== "" && !/^\d+$/.test(city) && city.length > 2) {
            // localStorage.setItem("city", city);
            getWeatherByCity(`q=${city}`, renderCurrentWeather);
            getWeatherForeCast(city);
            cityInput.value = ""; 
        }else {
            alert("Please enter a city name.");
        }
}

cityInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        handleSearch();
    }
    
    
})
searchBtn.addEventListener('click', handleSearch);


// Other Cites Weather


function renderOtherCitiesWeather(data) {
    // otherCites.innerHTML = "";
    otherCities.innerHTML += `
                    <div class="city-card" data-city="${data.name}">
                        <div class="city-card-left">
                            <div class="other-capital-city">
                                <p class="other-capital">${data.sys.country}</p>
                                <p class="other-city">${data.name}</p>
                            </div>
                            
                            <p class="other-city-weather-condition">${data.weather[0].main}</p>
                        </div>
                        <div class="city-card-right">
                            <p class="other-city-icon"><img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon" width="90"></p>
                            <p class="other-city-temp">${Math.round(data.main.temp)}°</p>
                        </div>
                    </div>
                `
}


function renderChanceOfRain(data){

    const hours = data.forecast.forecastday[0].hour;

    rainPercentage.innerHTML = "";

    for (let i = 0; i < hours.length; i += 4) {
        

        const bar = document.createElement("div");
        bar.classList.add("bar");
        if(hours[i].chance_of_rain == 0){
            bar.style.height = "1%";
        }else
            bar.style.height = hours[i].chance_of_rain + "%";

        

        const time = document.createElement("span");
        time.textContent = hours[i].time.split(" ")[1];

        bar.appendChild(time);
        rainPercentage.appendChild(bar);
    }
}





function renderFavCities(data){
    favCities.innerHTML += `
                    <div class="city-card" data-city="${data.name}">
                        <div class="city-card-left">
                            <div class="other-capital-city">
                                <p class="other-capital">${data.sys.country}</p>
                                <p class="other-city">${data.name}</p>
                            </div>
                            
                            <p class="other-city-weather-condition">${data.weather[0].main}</p>
                        </div>
                        <div class="city-card-right">
                            <p class="other-city-icon"><img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png" alt="Weather Icon" width="90"></p>
                            <p class="other-city-temp">${Math.round(data.main.temp)}°</p>
                        </div>
                    </div>
                `

}

function handleCityCardClick(e){
    const card = e.target.closest(".city-card");

    if(!card) return;

    const city = card.dataset.city;

    console.log(card);
    console.log(city);

    getWeatherByCity(`q=${city}`, renderCurrentWeather);
    getWeatherForeCast(city);
}

favCities.addEventListener("click", handleCityCardClick);
otherCities.addEventListener("click", handleCityCardClick);
