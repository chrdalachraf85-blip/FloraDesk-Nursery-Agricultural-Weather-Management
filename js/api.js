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
