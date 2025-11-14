// Main JavaScript for Desenvolvendo Futuro Platform
document.addEventListener('DOMContentLoaded', function () {

  initScrollReveal();
  initCounters();
  initCarousels();
  initSmoothScrolling();

// ==========  NOVO: só loga o botão real  ==========
document.addEventListener('click', e => {
  if (e.target.tagName === 'BUTTON') {
  console.log('Botão pressionado:', e.target.textContent.trim());
  }
});
function initScrollReveal() {
const revealElements = document.querySelectorAll('.reveal-element');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
  if (entry.isIntersecting) {
  entry.target.classList.add('revealed');
  }
});
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  revealElements.forEach(element => {
  revealObserver.observe(element);
  });
}

  function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
    if (entry.isIntersecting) {
    const counter = entry.target;
    const target = parseInt(counter.getAttribute('data-count'));
    animateCounter(counter, target);
    counterObserver.unobserve(counter);
    }
});
  }, { threshold: 0.5 });
  counters.forEach(counter => {
  counterObserver.observe(counter);
});
}
  function animateCounter(element, target) {
  let current = 0;
  const increment = target / 100;
  const duration = 2000;
  const stepTime = duration / 100;
  const timer = setInterval(() => {
  current += increment;
  if (current >= target) {
  current = target;
  clearInterval(timer);
}
element.textContent = Math.floor(current).toLocaleString();
  }, stepTime);
}

function initCarousels() {
  if (document.getElementById('success-stories')) {
  new Splide('#success-stories', {
  type: 'loop',
  perPage: 3,
  perMove: 1,
  gap: '2rem',
  autoplay: true,
  interval: 5000,
  pauseOnHover: true,
  breakpoints: {
  1024: { perPage: 2 },
  640: { perPage: 1 }
}
 }).mount();
   }
    }

  function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
  e.preventDefault();
  const target = document.querySelector(this.getAttribute('href'));
  if (target) {
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
});
  });
     }
     console.log('Desenvolvendo futuro platform initialized successfully!');
     });