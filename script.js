async function getWeather() {
  
  let city = document.getElementById("city").value;


  let apiKey = "8e75fa589a240c1a9b738d312438edfe";

  
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

 
  let response = await fetch(url);

 
  if (response.ok) {
    let data = await response.json(); 

    document.getElementById("result").innerHTML = `
      <h3>${data.name}, ${data.sys.country}</h3>
      <p>🌡 Temperature: ${data.main.temp}°C</p>
      <p>☁ Condition: ${data.weather[0].description}</p>
      <p>💧 Humidity: ${data.main.humidity}%</p>
      <p>🌬 Wind Speed: ${data.wind.speed} m/s</p>
    `;
  } else {
    
    document.getElementById("result").innerHTML = "❌ City not found!";
  }
}
