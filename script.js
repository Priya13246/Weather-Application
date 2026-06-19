async function getData() {

    const cityName = document.getElementById("cityInput").value.trim();

    if (cityName === "") {
        document.getElementById("result").innerHTML =
            `<h4 class="text-danger text-center">Please enter a city name!</h4>`;
        return;
    }

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=ca018df54353f065aaed7d802825b8be`
        );

        const data = await response.json();

        console.log(data); // For debugging

        if (Number(data.cod) !== 200) {
            document.getElementById("result").innerHTML =
                `<h4 class="text-danger text-center">${data.message}</h4>`;
            return;
        }

        renderData(data);

    } catch (error) {

        console.error(error);

        document.getElementById("result").innerHTML =
            `<h4 class="text-danger text-center">Something went wrong!</h4>`;
    }
}

function renderData(data){

    document.getElementById("result").innerHTML = `
    
    <h3>${data.name} (${data.sys.country})</h3>

    <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

    <p>Temperature : ${data.main.temp} °C</p>

    <p>Humidity : ${data.main.humidity}%</p>

    <p>Weather : ${data.weather[0].description}</p>

    <p>Wind Speed : ${data.wind.speed} m/s</p>

    `;
}
