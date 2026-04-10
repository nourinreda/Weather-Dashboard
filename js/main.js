//Page Load
// Geolocation
window.onload = function() {
    getLocation();
    loadOthersCitiesWeather();
    GetFavCities();
}

function getLocation() {
    if(navigator.geolocation) {
        this.navigator.geolocation.getCurrentPosition(success, error);
    } else {
        alert("Geolocation is not supported by this browser.");
    }

}
let defCity = "Cairo"

// lat, lon
function success(position) {
    var lat = position.coords.latitude;
    var lon = position.coords.longitude;
    console.log("Latitude: " + lat + ", Longitude: " + lon);
    console.log(position);
    getWeatherByCity(`lat=${lat}&lon=${lon}`, renderCurrentWeather);
    getWeatherForeCast(`${lat},${lon}`);
    getAirPollution(`lat=${lat}&lon=${lon}`, renderAirUI)

}

function error(err) {
    getWeatherByCity(`q=${defCity}`, renderCurrentWeather);
    getWeatherForeCast(defCity);
    getAirPollution(`q=${defCity}`, renderAirUI)
}


var cities = [
    "Cairo",
    "London",
    "Paris",
    "New York",
    "Tokyo",
    "Berlin",
    "Dubai",
    "Rome",
    "Madrid",
    "Toronto"
];

function GetRandomCities() {
    let randomCites = [];
    while(randomCites.length < 3){
        let randomIndex = Math.floor(Math.random() * cities.length);
        if(!randomCites.includes(cities[randomIndex])){
            randomCites.push(cities[randomIndex]);
        }
    } 
    console.log(randomCites);
    return randomCites;
}

function loadOthersCitiesWeather() {
    let randomCites = GetRandomCities();
    randomCites.forEach(city => {
        getWeatherByCity(`q=${city}`, renderOtherCitiesWeather);
        
    });
}


function GetFavCities() {
    let favCites = JSON.parse(localStorage.getItem("favs")) || [];

    console.log(favCites);

    favCites.forEach(city => {
        getWeatherByCity(`q=${city}`, renderFavCities);
    });
}

