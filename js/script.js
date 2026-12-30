const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Revela os blocos conforme entram na área visível.
const revealTargets = document.querySelectorAll(
  ".section-kicker, .section-heading, .project-card, .about-content, .contact h2, .contact-link"
);
revealTargets.forEach((element) => element.classList.add("reveal"));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((element) => observer.observe(element));

// Atualiza o item ativo do menu conforme a seção atual.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: "-40% 0px -50% 0px" });

sections.forEach((section) => sectionObserver.observe(section));
const portraitWrap = document.querySelector(".portrait-wrap");
const colorImage = document.querySelector(".portrait-color");

let trail = [];
let animationFrame;

portraitWrap.addEventListener("pointermove", (event) => {
    const rect = portraitWrap.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    trail.push({
        x,
        y,
        time: Date.now()
    });

    if (trail.length > 35) {
        trail.shift();
    }

    if (!animationFrame) {
        animateTrail();
    }
});

function animateTrail() {
    const now = Date.now();

    trail = trail.filter(point => now - point.time < 900);

    const gradients = trail.map(point => {
        const age = now - point.time;
        const opacity = Math.max(0, 1 - age / 900);

        return `radial-gradient(
            circle 65px at ${point.x}% ${point.y}%,
            rgba(0,0,0,${opacity}) 0%,
            rgba(0,0,0,${opacity}) 45%,
            transparent 100%
        )`;
    });

    const mask = gradients.length
        ? gradients.join(", ")
        : "radial-gradient(circle, transparent, transparent)";

    colorImage.style.maskImage = mask;
    colorImage.style.webkitMaskImage = mask;

    if (trail.length > 0) {
        animationFrame = requestAnimationFrame(animateTrail);
    } else {
        animationFrame = null;
    }
}

portraitWrap.addEventListener("pointerleave", () => {
    trail = [];
});