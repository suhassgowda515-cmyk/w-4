/* DARK MODE */
const toggle = document.getElementById("toggleMode")
toggle.onclick = () => {
document.body.classList.toggle("dark")
}

// Global data for interconnections
let currentUser = null;
let currentWeather = null;

/* RANDOM USER */
function generateUser(){
fetch("https://randomuser.me/api/")
.then(res=>res.json())
.then(data=>{
let user=data.results[0]
currentUser = user;
let card=`
<div class="userCard">
<img src="${user.picture.medium}">
<p><b>${user.name.first} ${user.name.last}</b></p>
<p>${user.email}</p>
<p>${user.location.country}</p>
</div>
`
document.getElementById("userContainer").innerHTML=card
})
}
function addUserToTodo(){
if(currentUser){
let task = `Contact ${currentUser.name.first} ${currentUser.name.last}`;
document.getElementById("taskInput").value = task;
document.getElementById("subtaskInput").value = `Email: ${currentUser.email}`;
addTask();
}
}

/* WEATHER SEARCH */
function getWeather(){
let city=document.getElementById("cityInput").value
fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
.then(res=>res.json())
.then(data=>{
let lat=data.results[0].latitude
let lon=data.results[0].longitude
fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`)
.then(res=>res.json())
.then(weather=>{
let w=weather.current_weather
currentWeather = w;
document.getElementById("weatherResult").innerHTML=`
<p>Temperature: ${w.temperature} °C</p>
<p>Wind Speed: ${w.windspeed} km/h</p>
<p>Weather Code: ${w.weathercode}</p>
`
})
})
}
/* TODO LIST WITH SUBTASK */
function addTask(){
let task=document.getElementById("taskInput").value
let sub=document.getElementById("subtaskInput").value
if(task==="") return
let li=document.createElement("li")
li.innerHTML=`
<span onclick="toggleTask(this)">
${task}
<div class="subtask">${sub}</div>
</span>
<button onclick="deleteTask(this)">Delete</button>
`
document.getElementById("taskList").appendChild(li)
document.getElementById("taskInput").value=""
document.getElementById("subtaskInput").value=""
}

function deleteTask(btn){
btn.parentElement.remove()
}
function toggleTask(el){
el.classList.toggle("completed")
}


/* LIVE PRODUCT SEARCH */
function searchProducts(){
let input=document.getElementById("searchBox").value.toLowerCase()
let list=document.getElementById("productList")
let items=list.getElementsByTagName("li")
if(input===""){
list.classList.add("hidden")
return
}
list.classList.remove("hidden")
for(let i=0;i<items.length;i++){
let text=items[i].textContent.toLowerCase()
items[i].style.display = text.includes(input) ? "flex":"none"
}
}
function searchWeatherForProduct(){
let input = document.getElementById("searchBox").value;
if(input){
document.getElementById("cityInput").value = input; // Use product name as city? Or something
getWeather();
}
}