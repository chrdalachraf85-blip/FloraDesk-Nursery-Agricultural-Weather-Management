import { getplants } from "./api.js";
import { display, popup } from "./display.js";
import { validate } from "./validation.js";
import { prefilledit,editdb } from "./utils.js";

const plants = await getplants();
display(plants);


// document.querySelector(`input[name=${}]`)

document.getElementById("addbtn").addEventListener("click", () => {
    popup();
    validate((obj)=> {obj.id = `plt-${Date.now()}` ;plants.push(obj) ; display(plants) ;

})
});
document.getElementById("conatiner").addEventListener("click",(e)=>{
    const btn = e.target.closest("button[data-action=modify]")
    if(!btn)return
    popup()
    editdb(btn,plants)

    //  return console.log(btn) & console.log(document.getElementById(btn.id)) & 
    })
