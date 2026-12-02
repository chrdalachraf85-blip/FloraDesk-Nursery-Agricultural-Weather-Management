import { getplants } from "./api.js";
import { display, popup,dltpopup } from "./display.js";
import { validate } from "./validation.js";
import { prefilledit,editdb,deleteplant } from "./utils.js";

export let plants = await getplants();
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
    console.log(btn);
    
    popup()
    editdb(btn,plants)
    //  return console.log(btn) & console.log(document.getElementById(btn.id)) & 
    })

document.getElementById("conatiner").addEventListener("click",(e)=>{
    const btndelete = e.target.closest("button[data-action=delete]")
    if(!btndelete)return
    dltpopup()
    document.getElementById("finaldelete").addEventListener('click',() => {plants = deleteplant(btndelete.id,plants) ; display(deleteplant(btndelete.id))})
})
