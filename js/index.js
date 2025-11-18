// http://api.weatherapi.com/v1/current.json?key=23978970f3ea4131898221646251711&q=Mumbai&aqi=no
const weatherTemp = document.querySelector(".weather__temp h1");
const weatherLocation = document.querySelector(".weather__location h2");
const weatherTimeAndDate = document.querySelector(".weather__time-Date");
const weatherCondition = document.querySelector(".weather_mist");
const inputField = document.querySelector(".search_area");
const button = document.querySelector(".submit");
const weatherIcon = document.querySelector(".weather_icon");

button.addEventListener('click', searchForLocation)

let target = "Mumbai"

const fetchResults = async (targetLocation) => {
    let url = `http://api.weatherapi.com/v1/current.json?key=23978970f3ea4131898221646251711&q=${targetLocation}&aqi=no`

    const res = await fetch(url)

    const data = await res.json()




    let locationName = data.location.name;
    let time = data.location.localtime;
    let temp = data.current.temp_c;
    let condition = data.current.condition.text;
    let iconUrl = "https:" + data.current.condition.icon;

    updateDetails(temp, locationName, time, condition, iconUrl);



}

function updateDetails(temp, locationName, time, condition, iconUrl) {
    weatherTemp.innerText = temp + "°C";
    weatherLocation.innerText = locationName;
    weatherTimeAndDate.innerText = time;
    weatherCondition.innerText = condition;
    weatherIcon.src = iconUrl;
}

function searchForLocation(e) {
    e.preventDefault()
    target = inputField.value
    fetchResults(target)

}

fetchResults(target)