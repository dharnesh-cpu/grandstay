// Flip card logic
function flipCard(card) {
  card.classList.toggle('flipped');
}
// Animation on scroll for .animate elements
function revealOnScroll() {
  const reveals = document.querySelectorAll('.animate');
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    if (elementTop < windowHeight - 60) {
      reveals[i].classList.add('visible');
    }
  }
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('DOMContentLoaded', () => {
  revealOnScroll();
});

// Animated Counters
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    let started = false;
    function runCounter() {
      if (started) return;
      const rect = counter.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) {
        started = true;
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const increment = Math.ceil(target / 100);
        function update() {
          count += increment;
          if (count > target) count = target;
          counter.textContent = count;
          if (count < target) {
            requestAnimationFrame(update);
          }
        }
        update();
      }
    }
    window.addEventListener('scroll', runCounter);
    runCounter();
  });
}
window.addEventListener('DOMContentLoaded', animateCounters);

// Animate .stat and .offer-card on scroll
function revealStatsAndOffers() {
  document.querySelectorAll('.stat, .offer-card').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', revealStatsAndOffers);
window.addEventListener('DOMContentLoaded', revealStatsAndOffers);

// Parallax effect for hero
window.addEventListener('scroll', function() {
  const hero = document.querySelector('.parallax');
  if (hero) {
    let offset = window.pageYOffset;
    hero.style.backgroundPositionY = (offset * 0.5) + 'px';
  }
});

// Smooth scroll for nav links
const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Book Now button scroll
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// Contact form animation and fake submit
function submitForm(event) {
  event.preventDefault();
  document.querySelector('.contact-form').style.display = 'none';
  document.getElementById('contact-success').style.display = 'block';
  setTimeout(() => {
    document.querySelector('.contact-form').style.display = '';
    document.getElementById('contact-success').style.display = 'none';
    document.querySelector('.contact-form').reset();
  }, 2500);
  return false;
}

// Gallery slider
let currentSlide = 0;
function showSlide(n) {
  const slides = document.querySelectorAll('.gallery-img');
  if (!slides.length) return;
  slides.forEach(slide => slide.classList.remove('active'));
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
}
function changeSlide(n) {
  showSlide(currentSlide + n);
}
window.addEventListener('DOMContentLoaded', () => {
  showSlide(0);
});

// FAQ accordion
function toggleFAQ(btn) {
  btn.classList.toggle('active');
  const answer = btn.nextElementSibling;
  if (answer.classList.contains('open')) {
    answer.classList.remove('open');
  } else {
    document.querySelectorAll('.faq-answer.open').forEach(el => el.classList.remove('open'));
    answer.classList.add('open');
  }
}

// Newsletter subscription
function subscribeNewsletter(event) {
  event.preventDefault();
  document.querySelector('.newsletter-form').style.display = 'none';
  document.getElementById('newsletter-success').style.display = 'block';
  setTimeout(() => {
    document.querySelector('.newsletter-form').style.display = '';
    document.getElementById('newsletter-success').style.display = 'none';
    document.querySelector('.newsletter-form').reset();
  }, 2500);
  return false;
}
