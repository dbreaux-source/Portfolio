// ---------- 1. Button changes content ----------
const factButton = document.getElementById("fact-button");
const factText = document.getElementById("fact-text");

const facts = [
  "I am a student learning web development.",
  "My favorite foods are pizza, burgers, and cookies.",
  "I enjoy learning new things and making websites."
];
let factIndex = 0;

factButton.addEventListener("click", () => {
  factText.textContent = facts[factIndex];
  factIndex = (factIndex + 1) % facts.length;
  factButton.textContent = "Show another fact";
});

// ---------- 2. Style changes as the user types ----------
const nameInput = document.getElementById("name-input");
const namePreview = document.getElementById("name-preview");
const nameStatus = document.getElementById("name-status");

nameInput.addEventListener("input", () => {
  const typedName = nameInput.value.trim();
  const isLongEnough = typedName.length >= 3;

  namePreview.textContent = typedName ? "Hello, " + typedName + "!" : "Hello, stranger!";

  nameInput.classList.toggle("input-valid", isLongEnough);
  nameInput.classList.toggle("input-short", typedName.length > 0 && !isLongEnough);

  if (typedName.length === 0) {
    nameStatus.textContent = "";
  } else if (isLongEnough) {
    nameStatus.textContent = "Looks good!";
  } else {
    nameStatus.textContent = "Keep typing: use at least 3 characters.";
  }
});

// ---------- 3. Dynamic list (add and remove) ----------
const goalForm = document.getElementById("goal-form");
const goalInput = document.getElementById("goal-input");
const goalError = document.getElementById("goal-error");
const goalList = document.getElementById("goal-list");

function addGoal(goalText) {
  const listItem = document.createElement("li");

  const goalLabel = document.createElement("span");
  goalLabel.textContent = goalText;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-button";
  removeButton.textContent = "Remove";
  removeButton.setAttribute("aria-label", "Remove goal: " + goalText);
  removeButton.addEventListener("click", () => {
    listItem.remove();
    goalInput.focus();
  });

  listItem.appendChild(goalLabel);
  listItem.appendChild(removeButton);
  goalList.appendChild(listItem);
}

goalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const goalText = goalInput.value.trim();

  if (goalText === "") {
    goalError.textContent = "Error: Please type a goal before adding it.";
    goalError.hidden = false;
    goalInput.setAttribute("aria-invalid", "true");
    goalInput.focus();
    return;
  }

  goalError.hidden = true;
  goalInput.setAttribute("aria-invalid", "false");
  addGoal(goalText);
  goalInput.value = "";
  goalInput.focus();
});

["Learn CSS", "Learn JavaScript"].forEach(addGoal);
