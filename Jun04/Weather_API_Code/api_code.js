const cityData = {
    mumbai: {
        lat: 19.0760,
        lon: 72.8777
    },

    delhi: {
        lat: 28.6139,
        lon: 77.2090
    },

    bangalore: {
        lat: 12.9716,
        lon: 77.5946
    },

    newyork: {
        lat: 40.7128,
        lon: -74.0060
    },

    losangeles: {
        lat: 34.0522,
        lon: -118.2437
    },

    chicago: {
        lat: 41.8781,
        lon: -87.6298
    }
};

const citySelect =
document.getElementById("citySelect");

const dateTime =
document.getElementById("dateTime");

const weatherIcon =
document.getElementById("weatherIcon");

const currentTemp =
document.getElementById("currentTemp");

const weatherCondition =
document.getElementById("weatherCondition");

const maxTemp =
document.getElementById("maxTemp");

const minTemp =
document.getElementById("minTemp");

const windSpeed =
document.getElementById("windSpeed");

const feelsLike =
document.getElementById("feelsLike");

const humidity =
document.getElementById("humidity");

const toggleBtn =
document.getElementById("toggleBtn");

const extraDetails =
document.getElementById("extraDetails");


citySelect.addEventListener(
"change",
async function () {

    const city =
    cityData[citySelect.value];

    if (!city)
    {
        return;
    }

    const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

    try
    {
        const response =
        await fetch(url);

        const data =
        await response.json();

        const current =
        data.current;

        const daily =
        data.daily;

        currentTemp.textContent =
        current.temperature_2m + "°C";

        maxTemp.textContent =
        daily.temperature_2m_max[0] + "°C";

        minTemp.textContent =
        daily.temperature_2m_min[0] + "°C";

        windSpeed.textContent =
        current.wind_speed_10m + " km/h";

        feelsLike.textContent =
        current.apparent_temperature + "°C";

        humidity.textContent =
        current.relative_humidity_2m + "%";

        dateTime.textContent =
        new Date().toLocaleString();

        if(current.weather_code === 0)
        {
            weatherCondition.textContent =
            "Clear Sky";

            weatherIcon.textContent =
            "☀️";
        }
        else if(current.weather_code <= 3)
        {
            weatherCondition.textContent =
            "Cloudy";

            weatherIcon.textContent =
            "⛅";
        }
        else if(current.weather_code >= 51 &&
                current.weather_code <= 67)
        {
            weatherCondition.textContent =
            "Rain";

            weatherIcon.textContent =
            "🌧️";
        }
        else
        {
            weatherCondition.textContent =
            "Weather Update";

            weatherIcon.textContent =
            "🌤️";
        }
    }
    catch(error)
    {
        console.log(error);

        weatherCondition.textContent =
        "Error Loading Weather";
    }
});


toggleBtn.addEventListener(
"click",
function()
{
    const collapsed =
    extraDetails.classList.toggle(
        "collapsed"
    );

    toggleBtn.textContent =
    collapsed ?
    "View More" :
    "View Less";
});