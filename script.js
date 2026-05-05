document.addEventListener("DOMContentLoaded", () => {
  const navCollapse = document.querySelector(".navbar-collapse");
  const navLinks = document.querySelectorAll('a[href^="#"]');
  const revealItems = document.querySelectorAll(".reveal");
  const productItems = document.querySelectorAll(".product-animate");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!navCollapse?.classList.contains("show")) return;
      const instance = window.bootstrap?.Collapse?.getOrCreateInstance(navCollapse);
      instance?.hide();
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16 }
    );

    revealItems.forEach((item) => observer.observe(item));

    const productObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          productObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -12% 0px" }
    );

    productItems.forEach((item) => productObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    productItems.forEach((item) => item.classList.add("is-visible"));
  }
});
