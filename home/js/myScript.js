document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.my-nav a');
  const menuToggle = document.querySelector('.menu-toggle');
  const drawerClose = document.querySelector('.drawer-close');
  const navDrawer = document.querySelector('.my-nav');
  const navOverlay = document.querySelector('.nav-overlay');

  const openDrawer = () => {
    navDrawer?.classList.add('open');
    navOverlay?.classList.add('open');
    menuToggle?.setAttribute('aria-expanded', 'true');
  };

  const closeDrawer = () => {
    navDrawer?.classList.remove('open');
    navOverlay?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  };

  menuToggle?.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);
  navOverlay?.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeDrawer();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
      closeDrawer();
    });
  });

  const year = document.querySelector('#current-year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  const sections = document.querySelectorAll('main section[id]');
  const updateActiveLink = () => {
    let currentId = 'home';

    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= 140) {
        currentId = section.id;
      }
    });

    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (nearBottom && document.querySelector('#contact')) {
      currentId = 'contact';
    }

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // Gallery Lightbox
  const galleryCards = document.querySelectorAll('.gallery-card');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = lightbox?.querySelector('.lightbox-body img');
  const lightboxTitle = lightbox?.querySelector('.lightbox-title');
  const lightboxClose = lightbox?.querySelector('.lightbox-close');

  const openLightbox = (card) => {
    const img = card.querySelector('img');
    const captionText = card.querySelector('.gallery-caption span')?.textContent || img?.alt || '';
    if (!lightbox || !lightboxImg || !img) return;

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || '';
    if (lightboxTitle) lightboxTitle.textContent = captionText;

    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  galleryCards.forEach((card) => {
    card.addEventListener('click', () => openLightbox(card));
  });

  lightboxClose?.addEventListener('click', closeLightbox);

  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox?.classList.contains('show')) {
      closeLightbox();
    }
  });
});
