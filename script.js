// ===============================
// MOBILE MENU
// ===============================

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');

    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu when a navigation link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}


// ===============================
// PROFILE IMAGE FALLBACK
// ===============================

const photo = document.querySelector('.profile-photo');

if (photo) {
  photo.addEventListener('error', () => {
    photo.style.display = 'none';
  });

  if (photo.complete && !photo.naturalWidth) {
    photo.style.display = 'none';
  }
}


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

revealElements.forEach(element => {
  revealObserver.observe(element);
});


// ===============================
// CURRENT YEAR
// ===============================

const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// ===============================
// SUBTLE HOVER MOVEMENT
// ===============================

const canMove = !window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

if (canMove) {
  const interactiveElements = document.querySelectorAll(
    '.nav-contact, .gold-link, .inline-link, .contact-links a, .nav-links a, .monogram'
  );

  interactiveElements.forEach(element => {

    element.addEventListener('mousemove', event => {
      const box = element.getBoundingClientRect();

      const x =
        (event.clientX - box.left - box.width / 2) * 0.06;

      const y =
        (event.clientY - box.top - box.height / 2) * 0.08;

      element.style.transform =
        `translate(${x}px, ${y}px)`;
    });

    element.addEventListener('mouseleave', () => {
      element.style.transform = '';
    });

  });
}