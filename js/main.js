import { getplants } from "./api.js";
import { display, popup } from "./display.js";
import { validate } from "./validation.js";

 const plants = await getplants();
display(plants);
// popup()


// document.querySelector(`input[name=${}]`)

document.getElementById("addbtn").addEventListener("click", () => {
  popup();
  validate((obj)=> {obj.id = `plt-${Date.now()}` ;plants.push(obj) ; display(plants) ;
  })
});
document.getElementById("conatiner").addEventListener("click",(e)=>{
    const btn = e.target.closest("button[data-action=modify]")
    if(!btn)return
    const data = plants.find((e)=> e.id == btn.id)
    console.log(data)
    popup()
    const arr = ["name","scientificName","category","exposition","quantity","price"]
    arr.forEach((e)=>{
        let element = document.querySelector(`input[name=${e}]`)
        if(!element){
            element =document.querySelector(`select[name=${e}]`) 
        }
        console.log(e);
        element.value = data.e
  

    } )






    //  return console.log(btn) & console.log(document.getElementById(btn.id)) & 
    })
