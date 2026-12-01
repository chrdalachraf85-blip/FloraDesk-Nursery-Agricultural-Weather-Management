import { display } from "./display";

export function validate(Onvalid){
const validation = [
  {
    id: "name",
    message: "Veuillez saisir un nom composé d’au moins deux lettres.",
    regex: /^(?=.*[a-zA-Z]{2})[a-zA-Z\s]+$/,
  },
  {
    id: "scientificName",
    message: "Veuillez saisir un nom scientifique composé d’au moins deux lettres.",
    regex: /^(?=.*[a-zA-Z]{2})[a-zA-Z\s]+$/,
  },
  { id: "category", message: "Veuillez sélectionner une catégorie." },
  { id: "exposition", message: "Veuillez sélectionner une exposition." },
  { id: "quantity", message: "Veuillez saisir une quantité supérieure ou égale à 0." },
  { id: "price", message: "Veuillez saisir un prix supérieur ou égal à 0." },
];

document.querySelector("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    let firstError = null;
    let obj = {}
  validation.forEach(({ id, message, regex }) => {
    const input = document.querySelector(`[name=${id}]`);
    const error = input.nextElementSibling;
    const value = input.value.trim();
    
    error.classList.remove("hidden");
    let valid;
    if (regex) {
      valid = regex.test(value);
    } else if (input.type === "number") {
      valid = value !== "" && Number(value) >= 0;
    } else {
      valid = value !== "";
    }

    error.textContent = !valid ? message : "";
    console.log(input);
    
    input.classList.toggle("border-critical", !valid);
    input.classList.toggle("border-green", valid);
    if(valid){
        obj[id] = input.type === "number" ? Number(value) : value ;
    }else if (!firstError){
        firstError = input
    }
});
const formmsg = document.getElementById("valid-msg")
  if (firstError) return firstError.focus() ; formmsg.textContent = "invalid input";
  Onvalid(obj)
  document.getElementById('plant-popup').remove()
});
}



