const burgerButton = document.querySelector(".header__burger");
const navigation = document.querySelector(".header__nav");

if (burgerButton && navigation) {
  burgerButton.addEventListener("click", () => {
    const isOpen = burgerButton.getAttribute("aria-expanded") === "true";

    burgerButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("header__nav--open", !isOpen);
    document.body.classList.toggle("body--menu-open", !isOpen);
  });
}
