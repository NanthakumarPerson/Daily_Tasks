const mockWeatherData = {
    mumbai: {
        condition: "Tropical Humidity", icon: "🌦️", temp: "33°C", max: "36°C", min: "29°C",
        wind: "18 km/h", feelsLike: "39°C", humidity: "78%", time: "Tuesday, 02:15 PM",
        bgPath: "locations/mumbai.jpeg" 
    },
    delhi: {
        condition: "Sunny & Hazy", icon: "☀️", temp: "41°C", max: "44°C", min: "32°C",
        wind: "12 km/h", feelsLike: "43°C", humidity: "25%", time: "Wednesday, 11:00 AM",
        bgPath: "locations/delhi.jpg" 
    },
    bangalore: {
        condition: "Pleasant Breeze", icon: "⛅", temp: "24°C", max: "28°C", min: "20°C",
        wind: "22 km/h", feelsLike: "24°C", humidity: "60%", time: "Thursday, 06:45 PM",
        bgPath: "locations/bangalore.webp" 
    },
    newyork: {
        condition: "Light Rain", icon: "🌧️", temp: "14°C", max: "16°C", min: "9°C",
        wind: "25 km/h", feelsLike: "12°C", humidity: "85%", time: "Friday, 08:30 AM",
        bgPath: "locations/newyork.webp" 
    },
    losangeles: {
        condition: "Perfectly Clear", icon: "😎", temp: "22°C", max: "26°C", min: "15°C",
        wind: "8 km/h", feelsLike: "22°C", humidity: "45%", time: "Monday, 04:10 PM",
        bgPath: "locations/losangeles.jpeg" 
    },
    chicago: {
        condition: "Heavy Wind", icon: "💨", temp: "8°C", max: "11°C", min: "3°C",
        wind: "38 km/h", feelsLike: "4°C", humidity: "55%", time: "Saturday, 10:15 AM",
        bgPath: "locations/chicago.webp" 
    }
};

const citySelect = document.getElementById('citySelect');
const dateTime = document.getElementById('dateTime');
const weatherIcon = document.getElementById('weatherIcon');
const currentTemp = document.getElementById('currentTemp');
const weatherCondition = document.getElementById('weatherCondition');
const maxTemp = document.getElementById('maxTemp');
const minTemp = document.getElementById('minTemp');
const windSpeed = document.getElementById('windSpeed');
const feelsLike = document.getElementById('feelsLike');
const humidity = document.getElementById('humidity');
const toggleBtn = document.getElementById('toggleBtn');
const extraDetails = document.getElementById('extraDetails');

citySelect.addEventListener('change', (e) => {
    const selectedCity = e.target.value;
    
    const data = mockWeatherData[selectedCity];

    if (data) {
        dateTime.textContent = data.time;
        weatherIcon.textContent = data.icon;
        currentTemp.textContent = data.temp;
        weatherCondition.textContent = data.condition;
        maxTemp.textContent = data.max;
        minTemp.textContent = data.min;
        windSpeed.textContent = data.wind;
        feelsLike.textContent = data.feelsLike;
        humidity.textContent = data.humidity;

        document.body.style.backgroundImage = `url('${data.bgPath}')`;
        
    } else {
        console.error("ERROR: JavaScript cannot find data for:", selectedCity);
    }
});

toggleBtn.addEventListener('click', () => {
    const isCollapsed = extraDetails.classList.toggle('collapsed');
    toggleBtn.textContent = isCollapsed ? 'View More' : 'View Less';
});