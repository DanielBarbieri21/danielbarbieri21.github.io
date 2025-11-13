const STORAGE_KEY = "daniel-barbieri-theme";

const htmlElement = document.documentElement;
const profileImage = document.querySelector("#profile img");
const themeToggleButton = document.querySelector("#theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const currentYearElement = document.querySelector("#year");

const THEME_CONFIG = {
  light: {
    className: "light",
    image: "./assets/avatar-light.png",
    alt: "Foto de Daniel Barbieri em modo claro",
    themeColor: "#2563eb",
  },
  dark: {
    className: "",
    image: "./assets/avatar.png",
    alt: "Foto de Daniel Barbieri em modo escuro",
    themeColor: "#0f172a",
  },
};

function persistTheme(theme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* ignore private mode errors */
  }
}

function resolveInitialTheme() {
  try {
    const storedTheme = window.localStorage.getItem(STORAGE_KEY);
    if (storedTheme === "light" || storedTheme === "dark") {
      return storedTheme;
    }
  } catch {
    /* ignore private mode errors */
  }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

function applyTheme(theme) {
  const themeData = THEME_CONFIG[theme];
  if (!themeData) return;

  htmlElement.classList.toggle("light", theme === "light");

  if (profileImage) {
    profileImage.setAttribute("src", themeData.image);
    profileImage.setAttribute("alt", themeData.alt);
  }

  if (themeToggleButton) {
    themeToggleButton.setAttribute("aria-pressed", String(theme === "light"));
  }

  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", themeData.themeColor);
  }

  persistTheme(theme);
}

function toggleTheme() {
  const isCurrentlyLight = htmlElement.classList.contains("light");
  applyTheme(isCurrentlyLight ? "dark" : "light");
}

function initThemeToggle() {
  const initialTheme = resolveInitialTheme();
  applyTheme(initialTheme);

  if (themeToggleButton) {
    themeToggleButton.addEventListener("click", toggleTheme);
    themeToggleButton.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleTheme();
      }
    });
  }

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", (event) => {
    const storedTheme = (() => {
      try {
        return window.localStorage.getItem(STORAGE_KEY);
      } catch {
        return null;
      }
    })();

    if (!storedTheme) {
      applyTheme(event.matches ? "dark" : "light");
    }
  });
}

if (currentYearElement) {
  currentYearElement.textContent = new Date().getFullYear();
}

initThemeToggle();
