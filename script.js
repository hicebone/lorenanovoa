document.addEventListener("DOMContentLoaded", () => {
  const navCollapse = document.querySelector(".navbar-collapse");
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  const revealItems = document.querySelectorAll(".reveal");
  const contactForm = document.getElementById("contactForm");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!navCollapse?.classList.contains("show")) return;
      const instance = window.bootstrap?.Collapse?.getOrCreateInstance(navCollapse);
      instance?.hide();
    });
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = contactForm.querySelector("button[type='submit']");
    if (!button) return;

    const original = button.textContent;
    button.textContent = "Listo, falta conectar el envío";
    button.disabled = true;

    window.setTimeout(() => {
      button.textContent = original;
      button.disabled = false;
    }, 2200);
  });
});
