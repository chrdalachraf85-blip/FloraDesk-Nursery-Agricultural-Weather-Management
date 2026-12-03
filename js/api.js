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

        if (res.status >= 500) {
            const error = new Error("Weather service is temporarily unavailable");
            error.status = res.status;
            throw error;
        }
        if(res.status == 404){
            const error = new Error("Le service météo demandé est introuvable");
            error.status = res.status;
            throw error;
        }
        if(res.status == 429){
            const error = new Error("Trop de recherches en peu de temps. Veuillez patienter avant de réessayer");
            error.status = res.status;
            throw error;
        } 
        if(!res.ok) throw new Error(`wheather request failed try again`)

        const response = await res.json()

        if(!response.results?.length)throw new Error(`Ville introuvable au Maroc. Recherchez une ville marocaine.`)
    
        return response
}

export async function getweather(lat,lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,precipitation&forecast_days=1`
    const res = await fetch(url)
    if(!res.ok) throw new Error(`city not found`)
    const response = await res.json()
    return response
}

