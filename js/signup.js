"use strict";

(() => {
  const form = document.querySelector("#signup-form");
  const status = document.querySelector("#signup-status");
  const result = document.querySelector("#signup-result");
  const resultSummary = document.querySelector("#signup-result-summary");
  const whatsapp = document.querySelector("#signup-whatsapp");
  const submitButton = form?.querySelector('button[type="submit"]');
  const loginLink = document.querySelector("#signup-login-link");
  const loginNotice = document.querySelector("#login-notice");

  if (!form || !status || !result || !resultSummary || !whatsapp || !submitButton || !loginLink || !loginNotice) {
    return;
  }

  submitButton.disabled = false;
  const requiredFields = Array.from(form.querySelectorAll("[required]"));

  const clearFeedback = () => {
    result.hidden = true;
    if (status.dataset.state) {
      status.hidden = true;
    }
  };

  const formatWhatsapp = (value) => {
    let digits = value.replace(/\D/g, "");
    if (digits.length > 11 && digits.startsWith("55")) {
      digits = digits.slice(2);
    }
    digits = digits.slice(0, 11);

    if (digits.length <= 2) {
      return digits ? `(${digits}` : "";
    }

    const areaCode = digits.slice(0, 2);
    const phoneNumber = digits.slice(2);
    const groupSize = digits.length > 10 ? 5 : 4;
    const formattedNumber = phoneNumber.length > groupSize
      ? `${phoneNumber.slice(0, groupSize)}-${phoneNumber.slice(groupSize)}`
      : phoneNumber;

    return `(${areaCode}) ${formattedNumber}`;
  };

  const getValidationMessage = (field) => {
    if (field.type === "checkbox" && !field.checked) {
      return "É necessário aceitar os termos para continuar.";
    }

    if (field.required && !field.value.trim()) {
      return "Este campo é obrigatório.";
    }

    if (field.type === "email" && field.validity.typeMismatch) {
      return "Informe um endereço de e-mail válido.";
    }

    if (field.type === "password" && field.value.length < 8) {
      return "A senha deve ter pelo menos 8 caracteres.";
    }

    if (field === whatsapp) {
      const digits = field.value.replace(/\D/g, "");
      if (digits.length !== 10 && digits.length !== 11) {
        return "Informe o DDD e um número com 10 ou 11 dígitos.";
      }
    }

    return "";
  };

  const validateField = (field) => {
    const message = getValidationMessage(field);
    const error = document.querySelector(`#${field.id}-error`);

    field.setCustomValidity(message);
    if (message) {
      field.setAttribute("aria-invalid", "true");
    } else {
      field.removeAttribute("aria-invalid");
    }

    if (error) {
      error.textContent = message;
      error.hidden = !message;
    }

    return message === "";
  };

  whatsapp.addEventListener("input", () => {
    whatsapp.value = formatWhatsapp(whatsapp.value);
    validateField(whatsapp);
  });

  requiredFields.forEach((field) => {
    if (field === whatsapp) {
      return;
    }

    const eventName = field.type === "checkbox" || field.tagName === "SELECT" ? "change" : "input";
    field.addEventListener(eventName, () => validateField(field));
  });

  form.addEventListener("input", clearFeedback);
  form.addEventListener("change", clearFeedback);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    result.hidden = true;
    const invalidFields = requiredFields.filter((field) => !validateField(field));

    if (invalidFields.length > 0) {
      status.textContent = "Confira os campos destacados antes de continuar.";
      status.dataset.state = "error";
      status.hidden = false;
      invalidFields[0].focus();
      return;
    }

    const businessName = form.elements.businessName.value.trim();
    const category = form.elements.category.value;
    const municipality = form.elements.municipality.value;

    resultSummary.textContent = `${businessName} · ${category} · ${municipality}`;
    result.hidden = false;
    status.textContent = "Pré-cadastro validado localmente.";
    status.dataset.state = "success";
    status.hidden = false;
    loginNotice.hidden = true;
    form.reset();
    status.focus();
  });

  loginLink.addEventListener("click", (event) => {
    event.preventDefault();
    loginNotice.hidden = false;
  });
})();
