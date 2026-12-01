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
