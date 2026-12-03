import { display, popup,errorweather,loading } from "./display.js";
import { validate } from "./validation.js";
import { plants } from "./main.js";
import { getcordinates,getweather } from "./api.js";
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



export function editdb(btn,plants){
    const slected = plants.find((e)=> e.id == btn.id)
    const index = plants.findIndex((e)=> e.id == btn.id)
    console.log(index);

    document.getElementById("plant-popup-title").textContent =`Modify ${slected.name}`
    prefilledit(slected)
    validate((obj)=> {plants[index] = {...slected,...obj} ; display(plants)})
}



export function deleteplant(idd){
    const nondeletedplant = plants.filter((e)=> e.id != idd)
    return nondeletedplant
}



export async function refreshweather(cityInput,WEATHER_CODES){
    try {
        loading()
        const geo = await getcordinates(cityInput);
        const { latitude, longitude } = geo.results[0];
        const weather = await getweather(latitude, longitude);
        updatewheather(weather,WEATHER_CODES)
    } catch (error) {
        errorweather(error)
    }

}


async function updatewheather(weather,WEATHER_CODES){

    const wcode = weather.current.weather_code
    document.getElementById("temp").textContent =`${weather.current.temperature_2m} °C` 
    document.getElementById("wind").textContent =`${weather.current.wind_speed_10m} km/h` 
    document.getElementById("Précipitations").textContent =`${weather.current.precipitation} mm` 
    console.log(wcode);
    document.getElementById("weatherlogo").textContent = WEATHER_CODES[wcode].icon
    
    const advice = document.getElementById("advice")
    const rain = weather.current.precipitation 

    function advicefill(rain){
        if (rain >= 5) advice.textContent = "No need to water today";
        if (rain > 0) advice.textContent = "Light rain expected: check the soil before watering";
        advice.textContent = "No rain expected: water if the soil is dry";
    }
    advicefill(rain)
}


// export function filtering(){
//     const searchplant = document.getElementById("search-plants")
//     let category = document.getElementById("category-filter")
//     let sort =document.getElementById("sorting")
//     let data ;
//     searchplant.addEventListener("input",()=>{
//         data = plants.filter((e)=> 
//              e.name.toLowerCase().trim().includes(searchplant.value.toLowerCase().trim()) || e.scientificName.toLowerCase().trim().includes(searchplant.value.toLowerCase().trim())
//         )
//         display(data)
//     })

//     category.addEventListener("change",()=>{
//         if(category.value === "") { return display(plants)}
//         let filterbycategory = (data || plants).filter((e)=> e.category === category.value)
//         display(filterbycategory);
//     })


//     sort.addEventListener("change",()=>{
//         if(sort.value === "price-asc"){ display((data|| plants).sort((a,b)=> a.price - b.price))}
//         if(sort.value === "price-desc"){display((data|| plants).sort((a,b)=> b.price - a.price))}
//         if(sort.value === "name-asc"){display([...plants].sort((a, b) =>a.name.localeCompare(b.name, "fr", { sensitivity: "base" })));}
//         if(sort.value === "name-desc"){display( [...plants].sort((a, b) =>b.name.localeCompare(a.name, "fr", { sensitivity: "base" })));}
//         if(sort.value === "quantity-asc"){display((data|| plants).sort((a,b)=> a.quantity - b.quantity))  }
//     })

// }

export function filtering(){
    const searchplant = document.getElementById("search-plants")
    let category = document.getElementById("category-filter")
    let sort =document.getElementById("sorting")
    function applyFilters(){
        
        const value = searchplant.value.toLowerCase().trim()
       const filtred = plants.filter((e)=>{
        const match_search = e.name.toLocaleLowerCase().includes(value) || e.scientificName.toLocaleLowerCase().includes(value);
        const match_category = category.value === "" || e.category === category.value;
        return match_category && match_search   
    })
        if(sort.value === "price-asc"){ display(filtred.sort((a,b)=> a.price - b.price))}
        if(sort.value === "price-desc"){display(filtred.sort((a,b)=> b.price - a.price))}
        if(sort.value === "name-asc"){display(filtred.sort((a, b) =>a.name.localeCompare(b.name, "fr", { sensitivity: "base" })));}
        if(sort.value === "name-desc"){display( filtred.sort((a, b) =>b.name.localeCompare(a.name, "fr", { sensitivity: "base" })));}
        if(sort.value === "quantity-asc"){display(filtred.sort((a,b)=> a.quantity - b.quantity))  }

    }

    searchplant.addEventListener("input", applyFilters);
  category.addEventListener("change", applyFilters);
  sort.addEventListener("change", applyFilters);

}



















