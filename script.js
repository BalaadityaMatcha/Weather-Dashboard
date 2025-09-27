const apiKey = "35829758ca9003cb93c6323144243801"; // API key from OpenWeather Website

async function getWeather(){
    const city = document.getElementById("cityInput").value;
    const resultDiv1 = document.getElementById("weatherResult");

    if(!city){
        resultDiv1.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{
        const response = await fetch(url);
        if(!response.ok) throw new Error("City not found");

        const data = await response.json();
        const { name } = data;
        const { temp, humidity } = data.main;
        const { description, icon } = data.weather[0];

        resultDiv1.innerHTML = `
        <div id="res1">
            <h2>${name}</h2>
            <p><img src="http://openweathermap.org/img/wn/${icon}@2x.png" alt="icon"></p>
            <p><strong>${temp}°C</strong>, ${description}</p>
            <p>Humidity: ${humidity}%</p>
        </div>
        `;
    }
    catch(error){
        resultDiv1.innerHTML = "<p>City not found. Try again.</p>";
    }
}

async function getLocationWeather(){
    const resultDiv2 = document.getElementById("YourWeather");
    if(!navigator.geolocation){
        resultDiv2.innerHTML = "<p>Geolocation is not supported by your browser</p>";
        return;
    }
    navigator.geolocation.getCurrentPosition(
        async (position) => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;
            try{
                const response = await fetch(url);
                if(!response.ok) throw new Error("Sorry, Location Weather not found");
                const data = await response.json();
                const { name } = data;
                const { temp, humidity } = data.main;
                const { description, icon } = data.weather[0];

                resultDiv2.innerHTML = `
                <div id="res2">
                    <h2>${name}</h2>
                    <p><img src="http://openweathermap.org/img/wn/${icon}@2x.png" alt="icon"></p>
                    <p><strong>${temp}°C</strong>, ${description}</p>
                    <p>Humidity: ${humidity}%</p>
                </div>
                `;
            }
            catch(error){
                resultDiv2.innerHTML = "<p>Sorry, your location's weather is inaccessible</p>";
            }
        },
        (error) => {
                resultDiv2.innerHTML="<p>Location access denied or unavailable</p>";
            }
    );
}
