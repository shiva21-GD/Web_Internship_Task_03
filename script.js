 function getWeather() {
    let city = document.getElementById("city").value.trim();

    if (city === "") {
        alert("Enter city name");
        return;
    }

    // Step 1: Get latitude & longitude
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
    .then(res => res.json())
    .then(data => {

        if (!data.results) {
            document.getElementById("name").innerText = "City not found ❌";
            return;
        }

        let lat = data.results[0].latitude;
        let lon = data.results[0].longitude;
        let cityName = data.results[0].name;

        // Step 2: Get weather
        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
        .then(res => res.json())
        .then(weather => {

            document.getElementById("name").innerText = cityName;
            document.getElementById("temp").innerText =
                "Temperature: " + weather.current_weather.temperature + "°C";

        });

    })
    .catch(() => {
        document.getElementById("name").innerText = "Error fetching data ⚠️";
    });
}