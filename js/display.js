import {filtering } from "./utils.js";


export function display(filtredplants) {
  const container = document.querySelector("#plant-cards");
  container.replaceChildren();

  const data = filtering(filtredplants);
  if(data.length === 0 )displayempty()




  for(let i = 0 ; i < Math.min(data.length, 12); i++){
     const article = document.createElement("article");
    article.className = "relative overflow-hidden rounded-xl border border-border bg-surface";
    article.id = data[i].id
    const image = document.createElement("img");
    image.className = "h-36 w-full object-cover";
    image.src = data[i].image;
    image.alt = data[i].name;
    article.appendChild(image);

    const content = document.createElement("div");
    content.className = "p-3";

    const title = document.createElement("h3");
    title.className = "font-bold";
    title.textContent = data[i].name;
    content.appendChild(title);

    const scientificName = document.createElement("p");
    scientificName.className = "text-xs italic text-muted";
    scientificName.textContent = data[i].scientificName;
    content.appendChild(scientificName);

    const details = document.createElement("ul");
    details.className = "mt-4 space-y-1 text-xs text-muted";

    const category = document.createElement("li");
    category.textContent = `Catégorie : ${data[i].category}`;
    details.appendChild(category);

    const exposure = document.createElement("li");
    exposure.textContent = `Exposition : ${data[i].exposition}`;
    details.appendChild(exposure);

    const quantity = document.createElement("li");
    quantity.textContent = `Quantité : ${data[i].quantity}`;
    details.appendChild(quantity);

    const price = document.createElement("li");
    price.textContent = `Prix unitaire : ${data[i].price} DH`;
    details.appendChild(price);

    content.appendChild(details);

    const actions = document.createElement("div");
    actions.className = "mt-4 flex flex-row items-center gap-2";

    const modifyButton = document.createElement("button");
    modifyButton.dataset.action = "modify";
    modifyButton.type = "button";
    modifyButton.id = data[i].id;
    modifyButton.textContent = "Modifier";
    modifyButton.className = "rounded-lg border border-forest px-4 py-2 font-semibold text-forest hover:bg-sage";
    
    const deleteButton = document.createElement("button");
    deleteButton.dataset.action = "delete";
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";
    deleteButton.id = data[i].id;
    deleteButton.textContent = "Supprimer";
    deleteButton.className = "rounded-lg bg-critical px-4 py-2 font-semibold text-white hover:opacity-90";

    const stockBadge = document.createElement("span");
    stockBadge.textContent = "Stock critique";
    stockBadge.className = "absolute left-3 top-3 rounded-full border-2 border-red-400 bg-red-50 px-4 py-1 text-sm font-semibold text-red-600";
    stockBadge.setAttribute("hidden", "");
    if(data[i].quantity <= 5)stockBadge.hidden = false 


    actions.append(modifyButton, deleteButton, stockBadge);
    content.appendChild(actions);

    article.appendChild(content);
    container.append(article);
  }

    document.getElementById("ns").textContent = data.length
    document.getElementById("ts").textContent = data.reduce((acc,e) =>e.quantity + acc,0)
    document.getElementById("dh").textContent = data.reduce((acc,e) =>(e.price * e.quantity) +  acc,0)
}









export function popup() {
  document.getElementById("plant-popup")?.remove();

  const overlay = document.createElement("div");
  overlay.id = "plant-popup";
  overlay.className = "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-6";

  const dialog = document.createElement("section");
  dialog.className = "max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-[#faf8f1] p-5 text-[#064e3b] shadow-xl sm:p-8";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-labelledby", "plant-popup-title");

  const header = document.createElement("div");
  header.className = "mb-6 flex items-center justify-between border-b border-[#e5dfd0] pb-5";

  const title = document.createElement("h2");
  title.id = "plant-popup-title";
  title.className = "text-2xl font-bold sm:text-4xl";
  title.textContent = "Ajouter une plante";

  const closeButton = document.createElement("button");
  closeButton.type = "button";
  closeButton.className = "rounded p-2 text-3xl leading-none hover:bg-[#e9eddf]";
  closeButton.textContent = "×";
  closeButton.setAttribute("aria-label", "Fermer");
  closeButton.addEventListener("click", () => overlay.remove());

  header.append(title, closeButton);

  const form = document.createElement("form");
  form.className = "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6";
  form.id = "form"
  form.novalidate = true
  const fields = [
      { label: "Nom de la plante", name: "name", type: "text", placeholder: "Basilic grand vert" },
      { label: "Nom scientifique", name: "scientificName", type: "text", placeholder: "Ocimum basilicum" },
      { label: "Catégorie", name: "category", options: ["Arbre fruitier", "Aromatique", "Plante d'intérieur", "Plante ornementale", "Succulente"] },
      { label: "Exposition", name: "exposition", options: ["Lumière indirecte", "Mi-ombre", "Ombre", "Plein soleil"] },
      { label: "Quantité en stock", name: "quantity", type: "number", placeholder: "0", min: "0" ,max:100},
      { label: "Prix unitaire (DH)", name: "price", type: "number", placeholder: "0", min: "0", step: "0.5" },
    ];
    
  for (const field of fields) {
    const label = document.createElement("label");
    label.className = "flex flex-col gap-2 text-sm font-semibold sm:text-base";
    label.textContent = `${field.label} *`;

    let control;
    if (field.options) {
      control = document.createElement("select");
      for (const optionText of field.options) {
        const option = document.createElement("option");
        option.value = optionText;
        option.textContent = optionText;
        control.append(option);
      }
    } else {
      control = document.createElement("input");
      control.type = field.type;
      control.placeholder = field.placeholder;
      if (field.min) control.min = field.min;
      if (field.step) control.step = field.step;
    }

    control.name = field.name;
    control.className = "w-full rounded-xl border  bg-white px-4 py-3 font-normal outline-none focus:border-[#047857]";
    const errorMessage = document.createElement("p");
    errorMessage.className = "hidden text-xs font-normal text-red-600";
    errorMessage.textContent = "Veuillez remplir ce champ.";
    errorMessage.id = `${field.name}-error`;
    control.setAttribute("aria-describedby", errorMessage.id);
    label.append(control);
    label.append(errorMessage);
    form.append(label);
  }

  const footer = document.createElement("div");
  footer.className = "mt-6 flex flex-col-reverse gap-3 border-t border-[#e5dfd0] pt-5 sm:col-span-2 sm:flex-row sm:justify-end";

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.id = "ajouter";
  cancelButton.className = "rounded-xl border border-[#047857] px-6 py-3 font-semibold hover:bg-[#e9eddf]";
  cancelButton.textContent = "Annuler";
  cancelButton.addEventListener("click", () => overlay.remove());

  const saveButton = document.createElement("button");
  saveButton.type = "submit";
  saveButton.className = "rounded-xl bg-[#047857] px-6 py-3 font-semibold text-white hover:bg-[#065f46]";
  saveButton.textContent = "Enregistrer la plante";

  footer.append(cancelButton, saveButton);

  const status = document.createElement("p");
  status.id ="valid-msg"
  status.className = "mt-4 text-right text-sm";
  status.setAttribute("aria-live", "polite");

  form.append(footer);
  dialog.append(header, form, status);
  overlay.append(dialog);
  document.body.append(overlay);
}






export function dltpopup() {

  const overlay = document.createElement("div");
  overlay.id = "delete-popup";
  overlay.className = "fixed inset-0 z-50 grid place-items-center bg-black/45 p-4";

  const dialog = document.createElement("section");
  dialog.className = "w-full max-w-sm rounded-2xl border border-stone-200 bg-[#fffefa] p-6 text-center text-[#183522] shadow-xl";
  dialog.setAttribute("role", "alertdialog");
  dialog.setAttribute("aria-modal", "true");
  dialog.setAttribute("aria-labelledby", "delete-popup-title");

  const icon = document.createElement("div");
  icon.className = "mb-3 text-4xl leading-none text-red-700";
  icon.textContent = "🗑";

  const title = document.createElement("h2");
  title.id = "delete-popup-title";
  title.textContent = "Supprimer cette plante ?";
  title.className = "mb-2 font-serif text-xl font-bold leading-tight sm:text-2xl";

  const message = document.createElement("p");
  message.textContent = "Cette action est définitive.";
  message.className = "mb-6 font-serif text-base text-stone-700";

  const buttons = document.createElement("div");
  buttons.className = "flex gap-3";

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.textContent = "Annuler";
  cancelButton.className = "min-w-0 flex-1 rounded-lg border border-stone-400 px-2 py-2 font-serif font-semibold text-[#183522] hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-500";
  cancelButton.addEventListener("click", () => overlay.remove());

  const confirmButton = document.createElement("button");
  confirmButton.type = "button";
  confirmButton.id = "finaldelete"
  confirmButton.textContent = "Supprimer";
  confirmButton.className = "min-w-0 flex-1 rounded-lg bg-red-700 px-2 py-2 font-serif font-semibold text-white hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";
  confirmButton.addEventListener("click", () => {overlay.remove()});
  cancelButton.addEventListener("click",()=>{overlay.remove()})

  buttons.append(cancelButton, confirmButton);
  dialog.append(icon, title, message, buttons);
  overlay.append(dialog);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.remove();
  });
  document.body.append(overlay);
}




export function loading(){
  document.getElementById("weather-error-panel")?.remove();

  const weatherData = document.getElementById("weather-data");
  if (weatherData) weatherData.hidden = false;
  document.getElementById("temp").textContent = "… °C";
  document.getElementById("wind").textContent = "… km/h";
  document.getElementById("Précipitations").textContent = "… mm";
  document.getElementById("weatherlogo").textContent = "⏳";
  document.getElementById("advice").textContent = "Chargement de la météo…";
}





export function errorweather(error){
    const weatherData = document.getElementById("weather-data");
    if (!weatherData) return;

    const errorContainer = document.createElement("div");
    errorContainer.setAttribute("role", "alert");
    errorContainer.className = "flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200 bg-red-50/60 px-6 py-5 rounded-b-xl";
    errorContainer.id = "weather-error-panel";

    const copyGroup = document.createElement("div");
    copyGroup.className = "flex items-center gap-3.5 text-center sm:text-left";

    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.className = "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 text-lg font-bold";
    icon.textContent = "!";

    const copy = document.createElement("div");
    const title = document.createElement("p");
    title.className = "text-sm font-semibold text-gray-900";
    title.textContent = error?.name === "TypeError"
      ? "Impossible de contacter le service météo. Vérifiez votre connexion internet."
      : error?.message || "Une erreur météo est survenue. Veuillez réessayer.";

    copy.append(title);
    copyGroup.append(icon, copy);

    const retryButton = document.createElement("button");
    retryButton.type = "button";
    retryButton.id = "retry-weather-btn";
    retryButton.className = "inline-flex shrink-0 items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-700 shadow-xs transition hover:bg-red-50 hover:border-red-300 focus:outline-none focus:ring-2 focus:ring-red-500/20 cursor-pointer";

    const retryIcon = document.createElement("span");
    retryIcon.setAttribute("aria-hidden", "true");
    retryIcon.className = "text-base leading-none";
    retryIcon.textContent = "↻";
    retryButton.append(retryIcon, "Réessayer");
    console.log(error.e);
    
    if (error.status === 404 || error.status >= 500 || error.status === 429) {
      errorContainer.append(copyGroup,retryButton);
    }else {
      errorContainer.appendChild(copyGroup);
    }

    weatherData.hidden = true;
    weatherData.after(errorContainer);

   retryButton.addEventListener("click", () => {
    document.getElementById("search-weather")?.requestSubmit();
  });
}


export function displayempty(){
  const container = document.querySelector("#plant-cards");
  const message = document.createElement("p");
  message.className = "col-span-full rounded-xl border border-border bg-surface p-6 text-center text-muted";
  message.textContent = "Aucune plante trouvée.";
  container.append(message);
}

