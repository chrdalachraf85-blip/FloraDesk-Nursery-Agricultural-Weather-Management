export function display(data) {
  const container = document.querySelector("#plant-cards");

  container.replaceChildren();

data.forEach((plant) => {
    const article = document.createElement("article");
    article.className = "overflow-hidden rounded-xl border border-border bg-surface";
    article.id = plant.id
    const image = document.createElement("img");
    image.className = "h-36 w-full object-cover";
    image.src = plant.image;
    image.alt = plant.name;
    article.appendChild(image);

    const content = document.createElement("div");
    content.className = "p-3";

    const title = document.createElement("h3");
    title.className = "font-bold";
    title.textContent = plant.name;
    content.appendChild(title);

    const scientificName = document.createElement("p");
    scientificName.className = "text-xs italic text-muted";
    scientificName.textContent = plant.scientificName;
    content.appendChild(scientificName);

    const details = document.createElement("ul");
    details.className = "mt-4 space-y-1 text-xs text-muted";

    const category = document.createElement("li");
    category.textContent = `Catégorie : ${plant.category}`;
    details.appendChild(category);

    const exposure = document.createElement("li");
    exposure.textContent = `Exposition : ${plant.exposition}`;
    details.appendChild(exposure);

    const quantity = document.createElement("li");
    quantity.textContent = `Quantité : ${plant.quantity}`;
    details.appendChild(quantity);

    const price = document.createElement("li");
    price.textContent = `Prix unitaire : ${plant.price} DH`;
    details.appendChild(price);

    content.appendChild(details);

    const actions = document.createElement("div");
    actions.className = "mt-4 flex flex-col gap-2 sm:flex-row";

    const modifyButton = document.createElement("button");
    modifyButton.dataset.action = "modify";
    modifyButton.type = "button";
    modifyButton.id = plant.id;
    modifyButton.textContent = "Modifier";
    modifyButton.className = "rounded-lg border border-forest px-4 py-2 font-semibold text-forest hover:bg-sage";
    
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";
    deleteButton.id = plant.id;
    deleteButton.textContent = "Supprimer";
    deleteButton.className = "rounded-lg bg-critical px-4 py-2 font-semibold text-white hover:opacity-90";

    actions.append(modifyButton, deleteButton);
    content.appendChild(actions);

    article.appendChild(content);
    container.append(article);
});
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
      { label: "Quantité en stock", name: "quantity", type: "number", placeholder: "0", min: "0" },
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
//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//   form.addEventListener("submit", (event) => {
//     event.preventDefault();
//     
//   });

  form.append(footer);
  dialog.append(header, form, status);
  overlay.append(dialog);
  document.body.append(overlay);
}
