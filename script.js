const apiKey = "6ce3c8fb53e209cc7e02e08c3d4255df"; // REPLACE WITH YOUR ACTUAL API KEY!
const weatherButton = document.getElementById("getWeather");
const resultDiv = document.getElementById("result");

weatherButton.addEventListener("click", () => {
    const city = document.getElementById("city").value.trim(); // .trim() to remove whitespace
    if (!city) {
        resultDiv.innerHTML = "<p style='color: red;'>Please enter a city name.</p>";
        return;
    }

    // Construct the API URL
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(apiUrl)
        .then((response) => {
            if (!response.ok) {
                // Check if response is not successful (e.g., 404, 500)
                if (response.status === 404) {
                    throw new Error("City not found. Please check the spelling.");
                } else {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
            }
            return response.json(); // Parse the JSON response
        })
        .then((data) => {
            // Check if data contains necessary properties
            if (!data.main || !data.weather || data.weather.length === 0) {
                throw new Error("Invalid weather data received.");
            }

            const { main, weather, name } = data; // Destructure relevant data
            resultDiv.innerHTML = `
                <h2>Weather in ${name}</h2>
                <div><strong>Temperature:</strong> ${main.temp}°C</div>
                <div><strong>Feels Like:</strong> ${main.feels_like}°C</div>
                <div><strong>Min/Max Temp:</strong> ${main.temp_min}°C / ${main.temp_max}°C</div>
                <div><strong>Humidity:</strong> ${main.humidity}%</div>
                <div><strong>Condition:</strong> ${weather[0].description}</div>
                <div><strong>Pressure:</strong> ${main.pressure} hPa</div>
            `;
        })
        .catch((error) => {
            console.error("Error fetching weather:", error); // Log full error to console
            resultDiv.innerHTML = `<p style='color: red;'>Error: ${error.message}</p>`;
        });
});