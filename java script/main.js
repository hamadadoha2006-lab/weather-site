var searchInput = document.getElementById("search");
var submit = document.getElementById("submit");
var weatherData = {};
getWeather("Cairo");
async function getWeather(city) {
  var query = city || searchInput.value.trim();
  try {
    var res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=b59ac77bb513443da1f144510252410&q=${query}&days=3`);
    weatherData = await res.json();
    display();
  } catch (error) {
    console.log(error);
  }
}
function display() {
  var cartona = "";
  var current = weatherData.current;
  var forecastDays = weatherData.forecast.forecastday;
  cartona += `
    <div class="today forecast border-1 border-end">
      <div class="forecast-header d-flex justify-content-between align-items-center">
        <div class="day">${new Date(forecastDays[0].date).toLocaleDateString('en-US', { weekday: 'long' })}</div>
        <div class="date">${forecastDays[0].date}</div>
      </div>
      <div class="forecast-content" id="current">
        <div class="location">${weatherData.location.name}, ${weatherData.location.country}</div>
        <div class="degree">
          <div class="num display-2 fw-bold text-white">${current.temp_c}<sup>°</sup>C</div>
          <div class="forecast-icon">
            <img src="https:${current.condition.icon}" alt="" width="90"/>
          </div>
        </div>
        <div class="custom">${current.condition.text}</div>
        <span><img src="./images/imgi_3_icon-umberella.png" alt="umbrella">${current.wind_degree}%</span>
        <span><img src="./images/imgi_4_icon-wind.png" alt="wind"/> ${current.wind_kph} km/h</span>
        <span><img src="./images/imgi_5_icon-compass.png" alt="compass"/> ${current.wind_dir}</span>
      </div>
    </div>
  `;
  for (var i = 1; i < forecastDays.length; i++) {
    var day = forecastDays[i];
    cartona += `
      <div class="forecast border-1 border-end">
        <div class="forecast-header">
          <div class="day">${new Date(day.date).toLocaleDateString('en-US', { weekday: 'long' })}</div>
        </div>
        <div class="forecast-content h-100">
          <div class="forecast-icon">
            <img src="https:${day.day.condition.icon}" width="48"/>
          </div>
          <div class="degree">${day.day.maxtemp_c}<sup>°</sup>C</div>
          <small>${day.day.mintemp_c}<sup>°</sup>C</small>
          <div class="custom">${day.day.condition.text}</div>
        </div>
      </div>
    `;
  }
  document.getElementById("forecast").innerHTML = cartona;
}
searchInput.addEventListener("keyup", function() {
  var text = searchInput.value.trim();
  if (text.length >= 2) { 
    getWeather(text);
  }
});
submit.addEventListener("click", function() {
  getWeather();
});