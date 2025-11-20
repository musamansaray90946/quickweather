async function getWeather() {
    let city = document.getElementById("city").value.trim();
    if (!city) return;

    let apiKey = "6d7bb3ca8d2abccd53757283262793d0";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url, { mode: "cors" });
        let data = await response.json();

        if (data.cod !== 200) {
            document.getElementById("output").innerHTML = "City not found.";
            return;
        }

        document.getElementById("output").innerHTML = `
            <h3>${data.name}</h3>
            <p>Temperature: <strong>${data.main.temp}°C</strong></p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Condition: ${data.weather[0].description}</p>
        `;
    } catch (error) {
        document.getElementById("output").innerHTML = "Unable to load weather.";
    }
}
