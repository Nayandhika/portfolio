// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Reveal-on-scroll for sections and cards
const revealTargets = document.querySelectorAll(
  '.skill-card, .project-card, .timeline-item, .edu-card, .cert-chip, .recognition-card'
);

revealTargets.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(el => observer.observe(el));

// Active nav link highlight
const sections = Array.from(document.querySelectorAll('section[id]'));
const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));

const setActiveNav = (id) => {
  navAnchors.forEach(anchor => {
    anchor.classList.toggle('active', anchor.getAttribute('href') === `#${id}`);
    anchor.style.color = '';
  });
};

const updateActiveNav = () => {
  const marker = window.scrollY + window.innerHeight * 0.35;
  let activeSection = sections[0]?.id;

  sections.forEach(section => {
    if (section.offsetTop <= marker) activeSection = section.id;
  });

  if (activeSection) setActiveNav(activeSection);
};

navAnchors.forEach(anchor => {
  anchor.addEventListener('click', () => {
    setActiveNav(anchor.getAttribute('href').slice(1));
  });
});

window.addEventListener('scroll', updateActiveNav, { passive: true });
window.addEventListener('resize', updateActiveNav);
updateActiveNav();
