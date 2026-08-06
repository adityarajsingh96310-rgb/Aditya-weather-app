const apiKey = "1a99180dbd33e8787ca5be35b4357bf4";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");
const weatherDiv = document.getElementById("weather");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.cod != 200) {
            weatherDiv.innerHTML = `<h3>City not found!</h3>`;
            return;
        }

        weatherDiv.innerHTML = `
            <h2>${data.name}, ${data.sys.country}</h2>
            <h3>${data.main.temp} °C</h3>
            <p>🌤 ${data.weather[0].description}</p>
            <p>💧 Humidity: ${data.main.humidity}%</p>
            <p>💨 Wind: ${data.wind.speed} m/s</p>
            <p>🌡 Feels Like: ${data.main.feels_like} °C</p>
        `;
    } catch (error) {
        weatherDiv.innerHTML = `<h3>Something went wrong!</h3>`;
        console.log(error);
    }
}