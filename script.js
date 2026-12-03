// ---------- Contact form validation ----------
const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

const rules = {
  name:    { isValid: (v) => v.trim() !== "", message: "Error: Please enter your name." },
  email:   { isValid: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: "Error: Please enter a valid email address, like name@example.com." },
  message: { isValid: (v) => v.trim() !== "", message: "Error: Please enter a message." }
};

function showError(field, message) {
  const error = document.querySelector("#" + field.id + "-error");
  field.setAttribute("aria-invalid", "true");
  error.textContent = message;
  error.hidden = false;
}

function clearError(field) {
  const error = document.querySelector("#" + field.id + "-error");
  field.setAttribute("aria-invalid", "false");
  error.textContent = "";
  error.hidden = true;
}

function validateField(field) {
  const rule = rules[field.id];
  const valid = rule.isValid(field.value);
  if (valid) {
    clearError(field);
  } else {
    showError(field, rule.message);
  }
  return valid;
}

if (form) {
  const requiredFields = form.querySelectorAll("[required]");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalidFields = [...requiredFields].filter((field) => !validateField(field));

    if (invalidFields.length > 0) {
      invalidFields[0].focus();
      formStatus.textContent = "Please fix " + invalidFields.length + " error(s) above and try again.";
      return;
    }

    formStatus.textContent = "Thanks! Your message passed validation. This demo form does not send email.";
    form.reset();
    formStatus.focus();
  });

  requiredFields.forEach((field) => {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") {
        validateField(field);
      }
    });
  });
}

// ---------- Bonus: GitHub profile card (fetch) ----------
const githubCard = document.querySelector("#github-card");

async function loadGithubProfile() {
  try {
    const response = await fetch("https://api.github.com/users/dbreaux-source");
    if (!response.ok) {
      throw new Error("GitHub responded with status " + response.status);
    }
    const profile = await response.json();

    const avatar = document.createElement("img");
    avatar.src = profile.avatar_url;
    avatar.alt = "GitHub profile picture for " + profile.login;
    avatar.width = 96;
    avatar.height = 96;

    const info = document.createElement("div");
    const name = document.createElement("p");
    name.textContent = profile.name || profile.login;
    const repos = document.createElement("p");
    repos.textContent = "Public repositories: " + profile.public_repos;
    const link = document.createElement("a");
    link.href = profile.html_url;
    link.textContent = "View my GitHub profile";
    info.append(name, repos, link);

    const wrapper = document.createElement("div");
    wrapper.className = "github-profile";
    wrapper.append(avatar, info);
    githubCard.replaceChildren(wrapper);
  } catch (error) {
    githubCard.textContent = "Sorry, my GitHub profile could not be loaded right now. Please try again later.";
  }
}

if (githubCard) {
  loadGithubProfile();
}
