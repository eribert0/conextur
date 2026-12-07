"use strict";

const menuButton = document.querySelector(".nav-toggle");
const siteNavigation = document.querySelector("#main-navigation");
const copyrightYear = document.querySelector("#copyright-year");

if (menuButton && siteNavigation) {
  document.body.classList.add("has-js");

  const setMenuOpen = (isOpen) => {
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    siteNavigation.classList.toggle("is-open", isOpen);
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") !== "true";
    setMenuOpen(isOpen);
  });

  siteNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
}

if (copyrightYear) {
  copyrightYear.textContent = String(new Date().getFullYear());
}
