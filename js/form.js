const form = document.querySelector("#feedback-form");
const formStatus = document.querySelector("#form-status");
const quoteResult = document.querySelector("#quote-result");

// Each checker returns an error message, or "" when the value is fine.
const checkers = {
  name: (value) => (value.trim() === "" ? "Error: Please enter your full name." : ""),

  email: (value) => {
    if (value.trim() === "") return "Error: Please enter your email address.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
      return "Error: Email must look like name@example.com.";
    }
    return "";
  },

  phone: (value) => {
    if (value.trim() === "") return "Error: Please enter your phone number.";
    const digitsOnly = value.replace(/\D/g, "");
    if (digitsOnly.length !== 10) {
      return "Error: Phone number must have 10 digits, like 504-555-0123.";
    }
    return "";
  },

  topic: (value) => (value === "" ? "Error: Please choose a topic." : ""),

  message: (value) => (value.trim() === "" ? "Error: Please enter a message." : "")
};

function showError(field, message) {
  const errorBox = document.querySelector("#" + field.id + "-error");
  field.setAttribute("aria-invalid", "true");
  errorBox.textContent = message;
  errorBox.hidden = false;
}

function clearError(field) {
  const errorBox = document.querySelector("#" + field.id + "-error");
  field.setAttribute("aria-invalid", "false");
  errorBox.textContent = "";
  errorBox.hidden = true;
}

function checkField(field) {
  const message = checkers[field.id](field.value);
  if (message) {
    showError(field, message);
    return false;
  }
  clearError(field);
  return true;
}

// ---------- Bonus: fetch() a free public API ----------
function loadQuote() {
  quoteResult.textContent = "Loading a thought for you...";

  fetch("https://api.github.com/zen")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Request failed with status " + response.status);
      }
      return response.text();
    })
    .then((quote) => {
      quoteResult.textContent = "A thought while you're here: " + quote;
    })
    .catch(() => {
      quoteResult.textContent = "Sorry, a quote could not be loaded right now.";
    });
}

// ---------- Wire up the form ----------
const fields = form.querySelectorAll("[required]");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const invalidFields = [...fields].filter((field) => !checkField(field));

  if (invalidFields.length > 0) {
    invalidFields[0].focus();
    formStatus.textContent = "Please fix " + invalidFields.length + " error(s) above and try again.";
    return;
  }

  formStatus.textContent = "Thank you! Your form passed validation.";
  form.reset();
  loadQuote();
});

// Clear an error as soon as the user starts correcting the field.
fields.forEach((field) => {
  field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") {
      clearError(field);
    }
  });
});
