let history = [];
let lastcityhtml;

document.getElementById("srchbtn").addEventListener("click", function city() {
  let value = document.getElementById("cityname").value;
  getData(value);
});

function getRandomColor() {
  let val1 = Math.ceil(0 + Math.random() * 255);
  let val2 = Math.ceil(0 + Math.random() * 255);
  let val3 = Math.ceil(0 + Math.random() * 255);
  return `rgb(${val1},${val2},${val3})`;
}

async function getData(value) {
  //initalizing an async function
  try {
    let response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=4f1387a618bf4df6bcf181504252802&q=${value}`
    ); //fetching the api data
    let data = await response.json(); //converting response to json and storing it in data
    let weatherhtml = `<div id="card">
      <h2>${data.location.name}</h2><img src="https:${data.current.condition.icon}">
    </div>
    <h3>${data.location.country}</h3>
    <p>Temperature: ${data.current.temp_c}°C ${data.current.temp_f}F</p>
    <p>Feels Like:  ${data.current.feelslike_c}°C ${data.current.feelslike_f}F</p>
    <h4>Humidity: ${data.current.humidity}%</h4>`;
    document.getElementById("data").innerHTML = weatherhtml;
    let e = document.getElementById("data");
    e.style.backgroundColor = getRandomColor();
    his();
    lastcityhtml = weatherhtml;
  } catch (error) {
    console.log("Error: ", error);
  }
}

function his() {
  if (lastcityhtml) {
    history.unshift(lastcityhtml);
    if (history.length > 3) {
      history.pop();
    }
    let e = document.getElementById("his");
    e.innerHTML = history.join("");
    e.style.backgroundColor = getRandomColor();
  }
}

