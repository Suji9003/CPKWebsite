// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const body = document.body;

if (navToggle) {
  navToggle.addEventListener("click", () => {
    body.classList.toggle("nav-open");
  });

  // Close nav on link click (mobile)
  document.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", () => {
      body.classList.remove("nav-open");
    });
  });
}

// Simple fade-in on scroll using IntersectionObserver
const animatedEls = document.querySelectorAll("[data-animate]");

if ("IntersectionObserver" in window && animatedEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    }
  );

  animatedEls.forEach((el) => observer.observe(el));
} else {
  // Fallback: show all if IntersectionObserver not supported
  animatedEls.forEach((el) => el.classList.add("in-view"));
}

