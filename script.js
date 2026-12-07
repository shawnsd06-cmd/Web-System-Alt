const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function readTheme() {
  try {
    return localStorage.getItem("townly-theme");
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("townly-theme", theme);
  } catch {
    
  }
}

// Theme
function setTheme(theme) {
  const isDark = theme === "dark";
  root.setAttribute("data-theme", theme);
  saveTheme(theme);

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }
}

const savedTheme = readTheme();
setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
}

if (menuToggle && navLinks) {
  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }

  menuToggle.addEventListener("click", () =>
    setMenu(!navLinks.classList.contains("open"))
  );
  navLinks.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => setMenu(false))
  );
}

const documentTitle = document.getElementById("documentTitle");
const requestForm = document.getElementById("requestForm");
const formMessage = document.getElementById("formMessage");

if (documentTitle) {
  const selected = new URLSearchParams(location.search).get("document")?.trim();
  if (selected) {
    documentTitle.textContent = selected;
    document.title = `${selected} | Townly`;
  }
}

if (requestForm) {
  requestForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (formMessage) {
      formMessage.textContent =
        "Demo only: the form is working visually, but it is not connected to a database yet.";
    }
    requestForm.reset();
  });
}
