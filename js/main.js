import { getplants,getcordinates,getweather } from "./api.js";
import { display, popup,dltpopup } from "./display.js";
import { validate } from "./validation.js";
import { prefilledit,editdb,deleteplant,refreshweather } from "./utils.js";
import { WEATHER_CODES } from "../data/data.js";

export let plants = await getplants();
display(plants);
refreshweather("nador",WEATHER_CODES)

// document.querySelector(`input[name=${}]`)

document.getElementById("addbtn").addEventListener("click", () => {
    popup();
    validate((obj)=> {obj.id = `plt-${Date.now()}` ;plants.push(obj) ; display(plants) ;
})
});
document.getElementById("conatiner").addEventListener("click",(e)=>{
    const btn = e.target.closest("button[data-action=modify]")
    if(!btn)return
    console.log(btn);
    
    popup()
    editdb(btn,plants)
    //  return console.log(btn) & console.log(document.getElementById(btn.id)) & 
    })

document.getElementById("conatiner").addEventListener("click",(e)=>{
    const btndelete = e.target.closest("button[data-action=delete]")
    if(!btndelete)return
    dltpopup()
    document.getElementById("finaldelete").addEventListener('click',() => {plants = deleteplant(btndelete.id,plants) ; display(deleteplant(btndelete.id))})
})
const searchForm = document.getElementById("search-weather")
const cityInput = document.getElementById("weather-city")

searchForm.addEventListener("submit",async (e)=>{
    e.preventDefault()
    console.log("ffffffff");
    const value = cityInput.value
    console.log(cityInput.value);
   refreshweather(value,WEATHER_CODES)
})    







// async function refreshweather(){
//     const geo = await getcordinates(cityInput.value)
//     const lat = geo.results[0].latitude
//     const lon = geo.results[0].longitude
//     const weather = await getweather(lat,lon)
//     console.log(weather);
//     const wcode = weather.current.weather_code
//     document.getElementById("temp").textContent =`${weather.current.temperature_2m} °C` 
//     document.getElementById("wind").textContent =`${weather.current.wind_speed_10m} km/h` 
//     document.getElementById("Précipitations").textContent =`${weather.current.precipitation} mm` 
//     console.log(wcode);
//     document.getElementById("weatherlogo").textContent = WEATHER_CODES[wcode].icon
    
//     const advice = document.getElementById("advice")
//     const rain = weather.current.precipitation 

//     function advicefill(rain){
//         if (rain >= 5) advice.textContent = "No need to water today";
//         if (rain > 0) advice.textContent = "Light rain expected: check the soil before watering";
//             advice.textContent = "No rain expected: water if the soil is dry";
//     }
//     advicefill(rain)
// }