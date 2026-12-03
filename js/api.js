export async function  getplants(){
    const res = await fetch("data/plants.json")
    if(!res.ok) throw new Error ("cant fetch ")
    const response = await res.json();
    let cards = [];
    // for(let i = 0; i < 12 ; i++){
    //     cards.push(response.plants[i])
    // }
    return response.plants
}


// async function weather(city) {
    
// }

export async function getcordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&countryCode=MA&language=fr&format=json`;
    const res = await fetch(url)
    const response = res.json()
    return response
}

export async function getweather(lat,lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,precipitation&forecast_days=1`
    const res = await fetch(url)
    const response = await res.json()
    return response
}

