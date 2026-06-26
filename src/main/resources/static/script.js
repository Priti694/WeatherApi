let CityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("searchBtn");
const LocationBtn = document.getElementById("LocationBtn");
const api_key = "eb59620dc07bfed7641b3a24e06412d6";
const CurrentWeatherCard = document.querySelector('.weather-left .card ');
const fiveDaysForecastCard = document.querySelector('.day-forecast ');
const aqiCard = document.querySelector('.highlights ');
const sunriseCard = document.querySelector('.card2');
const humidityVal = document .getElementById ('humidityVal');
const visibilityVal = document .getElementById ('visibilityVal');
const pressureVal = document .getElementById ('pressureVal');
const windsVal = document .getElementById ('windsVal');
const feelsVal = document .getElementById ('feelsVal');
const hourlyForecastCard = document .querySelector('.hourly-forecast');
const aqiList=['Good','Fair','Moderate','Poor','Very Poor'];


function getWeatherDetails(name, lat, lon, country, state) {
    console.log ("Weather called");
    console.log(CurrentWeatherCard);

    const WEATHER_API_URL =
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${api_key}&units=metric`;

    const FORECAST_API_URL =
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${api_key}&units=metric`;
    const AIR_POLLUTION_API_URL =
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${api_key}`;
    let days = [
            'Sunday',
            'Monday',
            'Tuesday',
            'Wedensday',
            'Thursday',
            'Friday',
            'Satureday',
        ],
        Months = [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'June',
            'July',
            'Aug',
            'sep',
            'Oct',
            'Nov',
            'Dec'
        ];
    fetch (AIR_POLLUTION_API_URL ).then(res => res.json()).then(data =>{
        console.log (data);
        let { co, no, no2, o3, so2, nh3, pm10 } = data.list[0].components;
        aqiCard.innerHTML =`
         <div class="card-head">
                <p>Air Quality Index</p>
                <p class="air-index air-${data.list[0].main.aqi}">${aqiList[data.list[0].main.aqi - 1]}</p>
            </div>
        </div>
        <div class="air-indices">
            <i class="fa-solid fa-wind"></i>
            <div class="item">
                <p>PM10</p>
                <h2>${pm10}</h2>
            </div>
            <div class="item">
                <p>SO2</p>
                <h2>${so2}</h2>
            </div>
            <div class="item">
                <p>CO</p>
                <h2>${co}</h2>
            </div>
            <div class="item">
                <p>NH3</p>
                <h2>${nh3}</h2>
            </div>
            <div class="item">
                <p>NO2</p>
                <h2>${no2}</h2>
            </div>
            <div class="item">
                <p>NO</p>
                <h2>${no}</h2>
            </div>
            <div class="item">
                <p>O3</p>
                <h2>${o3}</h2>
            </div>
        </div>
    </div >

</div>       
 `;
    }).catch(() => {
        alert('failed to fetch air quality Index');
    })
    fetch(WEATHER_API_URL)
        .then(res => res.json())
        .then(data => {
            const date = new Date();
            CurrentWeatherCard.innerHTML = `<div class="current-weather">
                                    <div class="details">
                                        <h2>Now</h2>
                                       <p>${data.main.temp.toFixed(1)}&deg;C</p>
                                       <p>${(data.weather[0].description)} </p>
                                    </div>
                                    <div class=\"weather-icon\">
                                        <img src=\"https://openweathermap.org/img/wn/${(data.weather[0].icon)}@4x.png\" alt=\"Partly Cloudy\">
                
                                   </div>
                
                                </div>
                                <hr>
                                <div class=\"card-footer\">
                                    <p><i class=\"fa-solid fa-calendar-days\"></i>${days[date.getDay()]},${date.getDate()},${Months[date.getMonth()]}.${date.getFullYear()}</p>
                                    <p><i class=\"fa-solid fa-location-dot\"></i> ${name}.${country}</p>
                                </div>
                           </div>
                      </div>`;
            let{sunrise,sunset} = data.sys;
            let  {timeZone,visibility}=data;
            let {humidity,pressure,feels_like}=data.main;
            const speed = data.wind.speed;
            let   sRiseTime = moment.utc(sunrise ,'X').add(timeZone ,'seconds').format('hh:mm A');
            let  sSetTime = moment.utc(sunset,'X').add(timeZone ,'seconds').format('hh:mm A');
            sunriseCard.innerHTML =`
             <div class="card-head1">
        <p>Sunrise-Sunset</p>
        <div class="sunrise-sunset">
            <div class="item">
                <div class="icon">
                    <i class="fa-solid fa-sun"></i>
                </div>
                <div>
                    <p>Sunrise</p>
                    <h2>${sRiseTime }</h2>
                </div>
            </div>

        </div>

        <div class="item">
            <div class="icon">
                <i class="fa-solid fa-cloud-sun"></i>

            </div>
            <div>
                <p>Sunset</p>
                <h2>${sSetTime }</h2>
            </div>
        </div>
    </div>
</div>
            `;
            humidityVal.innerHTML =`  ${humidity}%`;
            visibilityVal.innerHTML =`  ${visibility /1000}km/h`;
            pressureVal.innerHTML =`  ${pressure}hpa`;
            windsVal .innerHTML =`  ${speed}m/s`;
            feelsVal .innerHTML =`  ${(feels_like - 273.15).toFixed (2)}&deg;C`;


        }).catch(() => {
        alert("Failed to fetch current weather");
    });
    fetch(FORECAST_API_URL).then(res => res.json()).then(data =>{
        let hourlyForecast = data.list;
        hourlyForecastCard.innerHTML = "";

        for (let i = 0; i < 8; i++) {

            let hrForecastDate = new Date(hourlyForecast[i].dt_txt);

            let hr = hrForecastDate.getHours();
            let a = hr >= 12 ? "PM" : "AM";

            if (hr == 0) hr = 12;
            else if (hr > 12) hr -= 12;

            hourlyForecastCard.innerHTML += `
    <div class="card8">
        <p>${hr} ${a}</p>
        <img src="https://openweathermap.org/img/wn/${hourlyForecast[i].weather[0].icon}.png">
        <p>${hourlyForecast[i].main.temp.toFixed(1)}&deg;C</p>
    </div>`;
        }

        let uniqueForecastDays = [];
        let fiveDaysForecast = data.list.filter(forecast => {
            let forecastDate = new Date(forecast.dt_txt).getDate();
            if(!uniqueForecastDays.includes(forecastDate )){
                return uniqueForecastDays.push(forecastDate);
            }
        });
        fiveDaysForecastCard .innerHTML = '';
        for(let i=1;i<fiveDaysForecast.length; i++){
            let date = new Date(fiveDaysForecast[i].dt_txt);
            fiveDaysForecastCard.innerHTML +=`
            <div class="day-forecast">
        <div class="forecast-item">
            <div class="icon-wrapper">
                <img src="https://openweathermap.org/img/wn/${fiveDaysForecast[i].weather[0].icon}.png" alt="Partly Cloudy">
                <span>${fiveDaysForecast[i].main.temp.toFixed(2)}&deg;C</span>
            </div>
            <p>${date.getDate()}${Months[date.getMonth()]}</p>
            <p>${days[date.getDay()]}</p>
        </div>    
            `;
        }
    }).catch(() => {
        alert('failed to fetch Weather forecast');
    });
}
function getCityCoordinates() {

    console.log("2. getCityCoordinates Called");

    let CityName = CityInput.value.trim();

    console.log("City:", CityName);


    let GEOCODING_API_URL =
        `https://api.openweathermap.org/geo/1.0/direct?q=${CityName}&limit=1&appid=${api_key}`;

    fetch(GEOCODING_API_URL)
        .then(res => res.json())
        .then(data => {
            let {name, lat, lon, country, state} = data[0];
            getWeatherDetails(name, lat, lon, country, state);
        })
        .catch(() => {
            alert(`Failed to fetch coordinates of ${CityName}`);
        });

}
searchBtn.addEventListener("click", () => {
    getCityCoordinates();
});

function getUserCoordinates() {
    navigator.geolocation.getCurrentPosition(position => {
            let {latitude, longitude} = position.coords;
        let REVERSE_GEOCODING_URL =
            `https://api.openweathermap.org/geo/1.0/reverse?lat=${latitude}&lon=${longitude}&limit=1&appid=${api_key}`;
            fetch(REVERSE_GEOCODING_URL).then(res => res.json()).then(data => {
                let {name, country, state} = data[0];
                getWeatherDetails(name, latitude, longitude, country, state);
            }).catch(() => {
                alert('Failed to fetch user Coordinates');
            });
        },error =>{
        if(error.code===error.PERMISSION_DENIED ){
            alert('Professionalisation permission denied.Please reset Location permission to grant access again');

        }
        }

    );
}

LocationBtn.addEventListener ("click",() =>{
    getUserCoordinates();
})

