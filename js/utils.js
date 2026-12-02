import { display, popup } from "./display.js";
import { validate } from "./validation.js";
import { plants } from "./main.js";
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