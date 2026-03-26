document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-w-id]").forEach((element) => {
    element.style.opacity = "";
    element.style.transform = "";
    element.style.webkitTransform = "";
    element.style.mozTransform = "";
    element.style.msTransform = "";
  });

  const forms = document.querySelectorAll(".w-form form");

  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const wrapper = form.closest(".w-form");
      if (!wrapper) return;

      const success = wrapper.querySelector(".w-form-done");
      const fail = wrapper.querySelector(".w-form-fail");

      if (fail) {
        fail.style.display = "none";
      }

      form.style.display = "none";

      if (success) {
        success.style.display = "block";
      }
    });
  });

  const menuToggle = document.querySelector(".topcon-menu-toggle");
  const navMenu = document.querySelector(".nav-menu-wrap");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
});
