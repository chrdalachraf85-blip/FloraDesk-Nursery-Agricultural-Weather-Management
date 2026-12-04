import { display, popup,errorweather,loading } from "./display.js";
import { validate } from "./validation.js";
import { plants } from "./main.js";
import { getcordinates,getweather } from "./api.js";
//on edit filling the form
export function prefilledit(data){
    
    const arr = ["name","scientificName","category","exposition","quantity","price"]
    arr.forEach((e)=>{
        let element = document.querySelector(`input[name=${e}]`)
        if(!element){
            element =document.querySelector(`select[name=${e}]`) 
        }
        console.log(data[e]);
        element.value = data[e]
    } )
}

// on edit submit edit the plant

export function editdb(btn,plants){
    const slected = plants.find((e)=> e.id == btn.id)
    const index = plants.findIndex((e)=> e.id == btn.id)
    console.log(index);

    document.getElementById("plant-popup-title").textContent =`Modifier la plante : ${slected.name}`
    prefilledit(slected)
    validate((obj)=> {plants[index] = {...slected,...obj} ; display(plants)})
}


//deleting a plant
export function deleteplant(idd){
    const nondeletedplant = plants.filter((e)=> e.id != idd)
    return nondeletedplant
}


//handling the loading and errors on the weather part 
export async function refreshweather(cityInput,WEATHER_CODES){
    try {
        loading()
        const geo = await getcordinates(cityInput);
        console.log(geo);
        
        const { latitude, longitude, name} = geo.results[0];
        const weather = await getweather(latitude, longitude);
        updatewheather(weather,WEATHER_CODES,name)
    } catch (error) {
        document.getElementById("weatherlogo").textContent = "";
        document.getElementById("header-icon").textContent = "";
        document.getElementById("header-city").textContent = "";
        errorweather(error)
    }

}

//filling the weather placeholders
async function updatewheather(weather,WEATHER_CODES,city){

    const wcode = weather.current.weather_code
    document.getElementById("temp").textContent =`${weather.current.temperature_2m} °C` 
    document.getElementById("wind").textContent =`${weather.current.wind_speed_10m} km/h` 
    document.getElementById("Précipitations").textContent =`${weather.current.precipitation} mm` 
    console.log(wcode);
    document.getElementById("weatherlogo").textContent = WEATHER_CODES[wcode].icon;
    document.getElementById("header-icon").textContent = WEATHER_CODES[wcode].icon;
    document.getElementById("header-city").textContent = city
    const advice = document.getElementById("advice")
    const rain = weather.current.precipitation 

    function advicefill(rain){
        if (rain >= 5) advice.textContent = "L’arrosage n’est pas nécessaire aujourd’hui.";
        if (rain > 0) advice.textContent = "Pluie légère prévue : vérifiez l’humidité du sol avant d’arroser.";
        advice.textContent = "Adaptez l’arrosage à l’humidité du sol et aux précipitations.";
    }
    advicefill(rain)
}
//the feltring func 
export function filtering(plantList = plants){
    const searchplant = document.getElementById("search-plants")
    let category = document.getElementById("category-filter")
    let sort =document.getElementById("sorting")
        
        const value = searchplant.value.toLowerCase().trim()
       const filtred = plantList.filter((e)=>{
        const match_search = e.name.toLocaleLowerCase().includes(value) || e.scientificName.toLocaleLowerCase().includes(value);
        const match_category = category.value === "" || e.category === category.value;
         return match_category && match_search   
    })
        if(sort.value === "price-asc"){ filtred.sort((a,b)=> a.price - b.price)}
        if(sort.value === "price-desc"){filtred.sort((a,b)=> b.price - a.price)}
        if(sort.value === "name-asc"){filtred.sort((a, b) =>a.name.localeCompare(b.name, "fr", { sensitivity: "base" }));}
        if(sort.value === "name-desc"){ filtred.sort((a, b) =>b.name.localeCompare(a.name, "fr", { sensitivity: "base" }));}
        if(sort.value === "quantity-asc"){filtred.sort((a,b)=> a.quantity - b.quantity)  }
        if(sort.value === "quantity-desc"){filtred.sort((a,b)=> b.quantity - a.quantity)  }
        return filtred

}



















