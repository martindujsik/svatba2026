document.addEventListener('DOMContentLoaded', function () {
  const navbar = document.getElementById('navbar');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const logo = document.querySelector('.nav-logo');
  const scrollIndicator = document.querySelector('.scroll-indicator');
  const mapModal = document.getElementById('map-modal');
  const modalClose = document.getElementById('modal-close');
  const detailObrad = document.querySelector('.detail-card.obrad');

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      mobileMenuToggle.classList.toggle('active');
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const offset = navbar.offsetHeight;
        const elementPos = targetElement.offsetTop - offset;
        window.scrollTo({ top: elementPos, behavior: 'smooth' });
      }
      navMenu.classList.remove('active');
      mobileMenuToggle.classList.remove('active');
    });
  });

  if (logo) {
    logo.addEventListener('click', (e) => {
      e.preventDefault();
      const targetElement = document.querySelector('#home');
      if (targetElement) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      navMenu.classList.remove('active');
      mobileMenuToggle.classList.remove('active');
    });
  }

  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = scrollIndicator.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const offset = navbar.offsetHeight;
        const elementPos = targetElement.offsetTop - offset;
        window.scrollTo({ top: elementPos, behavior: 'smooth' });
      }
    });
  }

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  function openModal() {
    mapModal.style.display = 'flex';
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    mapModal.style.display = 'none';
    document.body.classList.remove('modal-open');
  }

  if (detailObrad && mapModal) {
    detailObrad.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  window.addEventListener('click', (e) => {
    if (e.target === mapModal) {
      closeModal();
    }
  });

  window.addEventListener('touchstart', (e) => {
    if (e.target === mapModal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mapModal.style.display === 'flex') {
      closeModal();
    }
  });
});
