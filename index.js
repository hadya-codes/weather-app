const input = document.querySelector("input");
const btn = document.querySelector("#btn");
const city = document.querySelector(".today-info h2");
const country = document.querySelector(".today-info h3");
const todayImg = document.querySelector(".today-weathercard img");
const todayTemp = document.querySelector(".today-weathercard + div h3");
const todayStatus = document.querySelector(".today-weathercard + div p");
const tomorrow = document.querySelector(".tomorrow");
const tomorrowImg = tomorrow.querySelector("img");
const tomorrowTemp = tomorrow.querySelector("h3");
const tomorrowStatus = tomorrow.querySelector("p");
const after = document.querySelector(".after");
const afterImg = after.querySelector("img");
const afterTemp = after.querySelector("h3");
const afterStatus = after.querySelector("p");
const weather = {
    herat: {
        city: "Herat",
        country: "Afghanistan",
        today: {
            temp: "35°C",
            status: "Sunny",
            image: "images/sunny.png"
        },
        tomorrow: {
            temp: "25°C",
            status: " partly sunny",
            image: "images/partly_cloudy.png"
        },
        after: {
            temp: "17°C",
            status: "Snowy",
            image: "images/snow.png"
        }
    },
    mazar: {
        city: "Mazar-e-Sharif",
        country: "Afghanistan",
        today: {
            temp: "22°C",
            status: "Partly Cloudy",
            image: "images/partly_cloudy.png"
        },
        tomorrow: {
            temp: "45°C",
            status: "Sunny",
            image: "images/sunny.png"
        },
        after: {
            temp: "20°C",
            status: "Snowy",
            image: "images/snow.png"
        }
    },
    "mazar-e-sharif": {
        city: "Mazar-e-Sharif",
        country: "Afghanistan",
        today: {
            temp: "33°C",
            status: "Partly Cloudy",
            image: "images/partly_cloudy.png"
        },
        tomorrow: {
            temp: "30°C",
            status: "Sunny",
            image: "images/sunny.png"
        },
        after: {
            temp: "25°C",
            status: "Snowy",
            image: "images/snow.png"
        }
    },
    panjshir: {
        city: "Panjshir",
        country: "Afghanistan",
        today: {
            temp: "22°C",
            status: "Partly Cloudy",
            image: "images/partly_cloudy.png"
        },
        tomorrow: {
            temp: "20°C",
            status: "Snowy",
            image: "images/snow.png"
        },
        after: {
            temp: "18°C",
            status: "Snowy",
            image: "images/snow.png"
        }
    }
};
function showWeather(cityName) {
    const searchCity = cityName.toLowerCase().trim();
    const data = weather[searchCity];
    if (!data) {
        alert("Please enter Herat, Mazar or Panjshir");
        return;
    }
    city.textContent = data.city;
    country.textContent = data.country;
    todayImg.src = data.today.image;
    todayTemp.textContent = data.today.temp;
    todayStatus.textContent = data.today.status;
    console.log("TODAY DONE");
    tomorrowImg.src = data.tomorrow.image;
    console.log(data.tomorrow.image);
    tomorrowTemp.textContent = data.tomorrow.temp;
    tomorrowStatus.textContent = data.tomorrow.status;
    console.log("TOMORROW DONE");
    afterImg.src = data.after.image;
    afterTemp.textContent = data.after.temp;
    afterStatus.textContent = data.after.status;
}
btn.addEventListener("click", function () {
    showWeather(input.value);
});
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        showWeather(input.value);
    }
});


