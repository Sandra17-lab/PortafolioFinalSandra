/* =========================================================
   PORTAFOLIO - Sandra Yaretzy Villegas Santana
   script.js
   ========================================================= */

// ----- Año actual en el footer -----
document.getElementById('currentYear').textContent = new Date().getFullYear();

// ----- Menú hamburguesa (mobile) -----
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Cerrar el menú al hacer clic en un enlace
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// ----- Navbar: cambio de estilo al hacer scroll -----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.background = 'rgba(13, 17, 23, 0.97)';
  } else {
    navbar.style.background = 'rgba(13, 17, 23, 0.85)';
  }
}, { passive: true });

// ----- Scroll suave para el botón "Ver proyectos" -----
const verProyectosBtn = document.getElementById('verProyectosBtn');
if (verProyectosBtn) {
  verProyectosBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById('proyectos');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

// ----- Accordion de habilidades -----
document.querySelectorAll('.skill-header').forEach(btn => {
  btn.addEventListener('click', () => {
    const isExpanded = btn.getAttribute('aria-expanded') === 'true';
    const body = btn.nextElementSibling;

    // Cerrar todos primero
    document.querySelectorAll('.skill-header').forEach(other => {
      other.setAttribute('aria-expanded', 'false');
      other.nextElementSibling.hidden = true;
    });

    // Abrir el actual si estaba cerrado
    if (!isExpanded) {
      btn.setAttribute('aria-expanded', 'true');
      body.hidden = false;
    }
  });
});

// ----- Animaciones de entrada con Intersection Observer -----
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

// Aplicar clase y observar a los elementos principales
const animatableSelectors = [
  '.project-card',
  '.skill-card',
  '.cert-placeholder',
  '.contact-card',
  '.about-text p',
  '.about-avatar',
];

animatableSelectors.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${i * 0.07}s`;
    observer.observe(el);
  });
});

// ----- Marcar enlace de nav activo al hacer scroll -----
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(section => sectionObserver.observe(section));
