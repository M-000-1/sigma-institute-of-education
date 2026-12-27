// SIGMA INSTITUTE OF EDUCATION
// Website interactions

document.addEventListener("DOMContentLoaded", () => {

  // Current year
  const year = document.querySelector("footer");
  if (year) {
    year.innerHTML = year.innerHTML.replace(
      "2026",
      new Date().getFullYear()
    );
  }

  // Smooth navigation
  document.querySelectorAll('nav a, .btn').forEach(link => {
    link.addEventListener("click", function(event) {
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Course card entrance animation
  const cards = document.querySelectorAll(".course-grid article");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show-card");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15
    });

    cards.forEach(card => observer.observe(card));
  } else {
    cards.forEach(card => card.classList.add("show-card"));
  }

  // Mouse tilt effect on desktop
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const campus = document.querySelector(".campus");

    if (campus) {
      campus.addEventListener("mousemove", event => {
        const rect = campus.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        campus.style.transform =
          `perspective(900px) rotateX(${(0.5-y)*5}deg) rotateY(${(x-0.5)*7}deg)`;
      });

      campus.addEventListener("mouseleave", () => {
        campus.style.transform = "";
      });
    }
  }

  // Footer year
  const footer = document.querySelector("footer");
  if (footer) {
    footer.innerHTML = footer.innerHTML.replace(
      /© 2026/,
      "© " + new Date().getFullYear()
    );
  }

});
