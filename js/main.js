import { getplants,getcordinates,getweather } from "./api.js";
import { display, popup,dltpopup } from "./display.js";
import { validate } from "./validation.js";
import { prefilledit,editdb,deleteplant,refreshweather,filtering } from "./utils.js";
import { WEATHER_CODES } from "../data/data.js";

export let plants = await getplants();
display(plants);
refreshweather("nador",WEATHER_CODES)


document.getElementById("addbtn").addEventListener("click", () => {
    popup();
    validate((obj)=> {obj.id = `plt-${Date.now()}` ;plants.unshift(obj) ; display(plants) ;
})
});

document.getElementById("conatiner").addEventListener("click",(e)=>{
    const btn = e.target.closest("button[data-action=modify]")
    if(!btn)return
    popup()
    editdb(btn,plants)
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
    const value = cityInput.value
   refreshweather(value,WEATHER_CODES)
})    


filtering()








