// Interacciones del portafolio
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-links");
  const links = document.querySelectorAll(".nav-links a");
  const progress = document.querySelector(".progress");
  const topButton = document.querySelector(".top");
  const year = document.querySelector("#year");

  if (year) year.textContent = new Date().getFullYear();

  // Menú móvil
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
    links.forEach(link => link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
    }));
  }

  // Indicador de desplazamiento y botón para volver arriba
  const updateScroll = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const percent = total > 0 ? window.scrollY / total * 100 : 0;
    if (progress) progress.style.width = `${percent}%`;
    if (topButton) topButton.classList.toggle("visible", window.scrollY > 450);
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  // Animación de entrada al aparecer en pantalla
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Resaltar la sección actual en la navegación
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));
  }
});
