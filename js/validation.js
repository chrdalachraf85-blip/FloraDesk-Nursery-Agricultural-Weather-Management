export function validate(Onvalid) {
  const form = document.querySelector("#form");

  const rules = [
    {
      id: "name",
      message: "Veuillez saisir un nom avec au moins deux lettres.",
      regex: /^(?=.*\p{L}{2})[\p{L}\s'-]+$/u,
    },
    {
      id: "scientificName",
      message: "Veuillez saisir un nom scientifique valide.",
      regex: /^(?=.*\p{L}{2})[\p{L}\s.'-]+$/u,
    },
    { id: "category", message: "Veuillez sélectionner une catégorie." },
    { id: "exposition", message: "Veuillez sélectionner une exposition." },
    {
      id: "quantity",
      message: "Veuillez saisir une quantité supérieure ou égale à 0.",
    },
    {
      id: "price",
      message: "Veuillez saisir un prix supérieur ou égal à 0.",
    },
  ];

  function validateField(rule) {
    const input = form.querySelector(`[name="${rule.id}"]`);
    const error = form.querySelector(`#${rule.id}-error`);
    const value = input.value.trim();

    let valid = value !== "";

    if (rule.regex) {
      valid = rule.regex.test(value);
    } else if (input.type === "number") {
      valid = value !== "" && Number(value) >= 0;
    }

    error.textContent = valid ? "" : rule.message;
    error.classList.toggle("hidden", valid);
    input.classList.toggle("border-critical", !valid);
    input.classList.toggle("border-green", valid);

    return valid;
  }

  // error realtime.
  rules.forEach((rule) => {
    const input = form.querySelector(`[name="${rule.id}"]`);
    const eventName = input.tagName === "SELECT" ? "change" : "input";

    input.addEventListener(eventName, () => validateField(rule));
    // input.addEventListener("blur", () => validateField(rule));
  });

  // submit errors
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const obj = {};
    let firstInvalidInput = null;

    rules.forEach((rule) => {
      const input = form.querySelector(`[name="${rule.id}"]`);

      if (!validateField(rule)) {
        if (firstInvalidInput === null) {
          firstInvalidInput = input;
        }
        return;
      }

      if (input.type === "number") {
        obj[rule.id] = Number(input.value);
      } else {
        obj[rule.id] = input.value.trim();
      }
    });

    if (firstInvalidInput !== null) {
      firstInvalidInput.focus();
      return;
    }

    Onvalid(obj);
    document.getElementById("plant-popup").remove();
  });
}