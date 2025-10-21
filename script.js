const apiKey = "95d8a76391256b34d2dbcad4806a6ff1"; 
document.getElementById("searchBtn").addEventListener("click", function() {
  const city = document.getElementById("cityInput").value;
  getWeather(city);
});

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
  const response = await fetch(url);
  const data = await response.json();

  if (data.cod === "404") {
    alert("City not found!");
    return;
  }

  document.getElementById("cityName").textContent = data.name;
  document.getElementById("temp").textContent = ` Temperature: ${data.main.temp}°C`;
  document.getElementById("desc").textContent = ` Condition: ${data.weather[0].description}`;
  document.getElementById("humidity").textContent = ` Humidity: ${data.main.humidity}%`;
}
