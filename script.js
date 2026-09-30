/* ============================================
   MESTIZA CAFÉ GOURMET — Script
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Preloader ---
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 2200);
  });
  // Fallback in case load already fired
  if (document.readyState === 'complete') {
    setTimeout(() => preloader.classList.add('hidden'), 2200);
  }

  // --- Scroll Reveal (Intersection Observer) ---
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Sticky Nav — Active link on scroll ---
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.menu-section');
  const navSticky = document.getElementById('navSticky');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '-60px 0px -50% 0px'
  });

  sections.forEach(sec => navObserver.observe(sec));

  // --- Nav shadow on scroll ---
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      navSticky.classList.add('scrolled');
    } else {
      navSticky.classList.remove('scrolled');
    }
  }, { passive: true });

  // --- Smooth scroll for nav links ---
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        const navHeight = navSticky.offsetHeight;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 10;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

  // --- Close modals with Escape key ---
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(modal => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
  });

  // --- Destacar día actual en horario ---
  const dayIndex = new Date().getDay(); // 0 = Domingo, 1 = Lunes, ..., 6 = Sábado
  const dayMap = [6, 0, 1, 2, 3, 4, 5]; // Lunes=0 ... Domingo=6
  const todayPos = dayMap[dayIndex];
  const scheduleThs = document.querySelectorAll('.footer-schedule-table th');
  const scheduleTds = document.querySelectorAll('.footer-schedule-table td');
  if (scheduleThs[todayPos]) scheduleThs[todayPos].classList.add('today');
  if (scheduleTds[todayPos]) scheduleTds[todayPos].classList.add('today');
});

// --- Modals ---
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(event, id, force = false) {
  if (force || event.target.id === id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }
}
