async function getWeather() {
    let city = document.getElementById("city").value.trim();
    if (!city) return;

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=6d7bb3ca8d2abccd53757283262793d0&units=metric`;

    try {
        let res = await fetch(url);
        let data = await res.json();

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
    } catch (err) {
        document.getElementById("output").innerHTML = "Error loading weather.";
    }
}
