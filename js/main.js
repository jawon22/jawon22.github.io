// =========================================
// PORTFOLIO SITE — JAVASCRIPT
// =========================================

document.addEventListener('DOMContentLoaded', () => {
  initTypingAnimation();
  initNavbarScroll();
  initMobileMenu();
  initScrollAnimations();
  initSmoothScroll();
  initActiveNavLink();
});

/**
 * 타이핑 애니메이션: Hero 섹션 직함
 */
function initTypingAnimation() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const phrases = [
    'SW 개발 엔지니어',
    'Fullstack Developer',
    'Java · Spring',
    '문제를 해결하는 개발자',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const TYPE_SPEED   = 75;
  const DELETE_SPEED = 38;
  const PAUSE_TIME   = 2200;

  function type() {
    const current = phrases[phraseIndex];

    if (!isDeleting) {
      el.textContent = current.slice(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(type, PAUSE_TIME);
        return;
      }
      setTimeout(type, TYPE_SPEED);
    } else {
      el.textContent = current.slice(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
      setTimeout(type, DELETE_SPEED);
    }
  }

  type();
}

/**
 * 네비게이션 스크롤 처리
 */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener(
    'scroll',
    () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    },
    { passive: true }
  );
}

/**
 * 모바일 메뉴 토글
 */
function initMobileMenu() {
  const btn  = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isOpen = !menu.classList.contains('hidden');
    menu.classList.toggle('hidden', isOpen);

    const icon = btn.querySelector('i');
    icon.className = isOpen ? 'fas fa-bars' : 'fas fa-xmark';
    btn.setAttribute('aria-label', isOpen ? '메뉴 열기' : '메뉴 닫기');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      const icon = btn.querySelector('i');
      icon.className = 'fas fa-bars';
      btn.setAttribute('aria-label', '메뉴 열기');
    });
  });
}

/**
 * Intersection Observer — 스크롤 진입 애니메이션
 */
function initScrollAnimations() {
  const targets = document.querySelectorAll(
    '.skill-card, .project-card, .contact-card, .timeline-card, [data-animate]'
  );

  targets.forEach((el) => el.classList.add('fade-in-up'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

/**
 * 부드러운 스크롤
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navbar    = document.getElementById('navbar');
      const navHeight = navbar?.offsetHeight || 64;
      const top       = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/**
 * 활성 네비게이션 링크
 */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  const OFFSET    = 120;

  function updateActive() {
    let current = '';

    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - OFFSET) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${current}`;
      link.classList.toggle('active', isActive);
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
}
