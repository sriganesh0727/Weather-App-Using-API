const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const result = document.getElementById("weather-result");
const error = document.getElementById("error");

const cityName = document.getElementById("city-name");
const weatherIcon = document.getElementById("weather-icon");
const description = document.getElementById("description");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

// ✅ Replace this with your OpenWeatherMap API key
const apiKey = "YOUR_API_KEY_HERE";

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city === "") return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod === "404") {
      showError("City not found!");
      return;
    }

    error.textContent = "";
    result.classList.remove("hidden");
    cityName.textContent = data.name + ", " + data.sys.country;
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    description.textContent = data.weather[0].description;
    temperature.textContent = data.main.temp;
    humidity.textContent = data.main.humidity;
    wind.textContent = data.wind.speed;
  } catch (err) {
    showError("Error fetching data.");
  }
});

function showError(msg) {
  result.classList.add("hidden");
  error.textContent = msg;
}
