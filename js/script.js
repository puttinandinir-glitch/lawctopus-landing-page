document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

const animatedsections = document.querySelectorAll("section");

const animatedobserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");

        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  },
);

animatedsections.forEach((section) => {
  section.classList.add("hidden");
  animatedobserver.observe(section);
});

const navsections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const navobserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + entry.target.id) {
          link.classList.add("active");
        }
      });
    });
  },
  {
    threshold: 0.4,
  },
);

navsections.forEach((section) => navobserver.observe(section));
