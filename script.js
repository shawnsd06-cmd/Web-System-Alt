// TOWNLY: THEME AND PAGE INTERACTIONS

const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const savedTheme = localStorage.getItem("townly-theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
updateThemeButton(savedTheme);

function updateThemeButton(theme) {
  if (!themeToggle) return;

  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("townly-theme", newTheme);
    updateThemeButton(newTheme);
  });
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

const documentTitle = document.getElementById("documentTitle");
const requestForm = document.getElementById("requestForm");
const formMessage = document.getElementById("formMessage");

if (documentTitle) {
  const params = new URLSearchParams(window.location.search);
  const selectedDocument = params.get("document");

  if (selectedDocument) {
    documentTitle.textContent = selectedDocument;
    document.title = `${selectedDocument} | Townly`;
  }
}

if (requestForm && formMessage) {
  requestForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent =
      "Demo only: the form is working visually, but it is not connected to a database yet.";
    requestForm.reset();
  });
}
