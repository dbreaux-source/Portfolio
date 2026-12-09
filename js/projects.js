const toggleButtons = document.querySelectorAll(".toggle-details");

toggleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const details = document.querySelector("#" + button.getAttribute("aria-controls"));
    const isOpen = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!isOpen));
    button.textContent = isOpen ? "Show details" : "Hide details";
    details.hidden = isOpen;
  });
});
