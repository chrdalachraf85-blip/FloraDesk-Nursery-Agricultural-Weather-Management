import { getplants,getcordinates,getweather } from "./api.js";
import { display, popup,dltpopup } from "./display.js";
import { validate } from "./validation.js";
import { prefilledit,editdb,deleteplant,refreshweather,filtering } from "./utils.js";
import { WEATHER_CODES } from "../data/data.js";
//gettng the plants and display them && giving the weather a default value
export let plants = await getplants();
display(plants);
refreshweather("nador",WEATHER_CODES)

//adding a plant with validation
document.getElementById("addbtn").addEventListener("click", () => {
    popup();
    validate((obj)=> {obj.id = `plt-${Date.now()}` ;plants.unshift(obj) ; display(plants) ;
})
});
//usint the edit func to edit the plants
document.getElementById("conatiner").addEventListener("click",(e)=>{
    const btn = e.target.closest("button[data-action=modify]")
    if(!btn)return
    popup()
    editdb(btn,plants)
    })

// handling the delete button with a confirmation before delete
document.getElementById("conatiner").addEventListener("click",(e)=>{
    const btndelete = e.target.closest("button[data-action=delete]")
    if(!btndelete)return
    dltpopup()
    document.getElementById("finaldelete").addEventListener('click',() => {plants = deleteplant(btndelete.id,plants) ; display(deleteplant(btndelete.id))})
})

//weather search handling
const searchForm = document.getElementById("search-weather")
const cityInput = document.getElementById("weather-city")
searchForm.addEventListener("submit",async (e)=>{
    e.preventDefault()
    if(cityInput.value === "")return
    const value = cityInput.value
   refreshweather(value,WEATHER_CODES)
})    
//searching && sorting && filtering handling

document.getElementById("search-plants").addEventListener("input", ()=>{display(filtering())});
document.getElementById("category-filter").addEventListener("change", ()=>{display(filtering())});
document.getElementById("sorting").addEventListener("change", ()=>{display(filtering())});





