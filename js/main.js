const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#nav");

if (menuButton && navigation) {
  const setMenuOpen = (isOpen) => {
    navigation.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") !== "true";
    setMenuOpen(isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuButton.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
}

document.querySelectorAll(".chips a").forEach((link) => {
  link.addEventListener("click", () => {
    const section = document.getElementById(link.hash.slice(1));

    if (section instanceof HTMLDetailsElement) {
      section.open = true;
    }
  });
});
