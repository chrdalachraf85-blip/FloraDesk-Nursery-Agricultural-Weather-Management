//fetching the plants from the json
export async function  getplants(){
    const res = await fetch("/data/plants.json")
    if(!res.ok) throw new Error ("Impossible de charger l’inventaire des plantes.")
    const response = await res.json();
    return response.plants
}


//getting the lat and lon 
export async function getcordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&countryCode=MA&language=fr&format=json`;
        const res = await fetch(url)

        if (res.status >= 500) {
            const error = new Error("Le service météo est temporairement indisponible. Veuillez réessayer plus tard.");
            error.status = res.status;
            throw error;
        }
        if(res.status == 404){
            const error = new Error("Le service météo demandé est introuvable");
            error.status = res.status;
            throw error;
        }
        if(res.status == 429){
            const error = new Error("Trop de recherches en peu de temps. Veuillez patienter avant de réessayer.");
            error.status = res.status;
            throw error;
        } 
        if(!res.ok) throw new Error("Impossible de récupérer les données météo. Veuillez réessayer.")

        const response = await res.json()

        if(!response.results?.length)throw new Error(`Ville introuvable au Maroc. Recherchez une ville marocaine.`)
            
        return response
}
//gettting the weather infos
export async function getweather(lat,lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,precipitation&forecast_days=1`
    const res = await fetch(url)
    if(!res.ok) throw new Error("Impossible de récupérer les données météo. Veuillez réessayer.")
    const response = await res.json()

    return response
}
