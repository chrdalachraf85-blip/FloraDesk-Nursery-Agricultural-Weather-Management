import { getplants } from "./api.js";
import { display,popup } from "./display.js";

const plants = await getplants();
display(plants);
// popup()


const validation = [
    {name}
]










document.getElementById("addbtn").addEventListener("click",()=>{
    popup()
    // const dd = document.querySelector("input[name=name]")
    // console.log(dd);
    
 })