/* ============================================
   NAVBAR - Sticky, Burger Menu, Active Link
   ============================================ */
const navbar = document.getElementById('navbar');
const burgerMenu = document.getElementById('burgerMenu');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Burger menu toggle
burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        burgerMenu.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Active link on scroll
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

/* ============================================
   HERO PARTICLES
   ============================================ */
function createParticles() {
    const container = document.getElementById('heroParticles');
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('hero-particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = (Math.random() * 6 + 2) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        container.appendChild(particle);
    }
}

createParticles();

/* ============================================
   SCROLL REVEAL ANIMATION
   ============================================ */
function revealOnScroll() {
    const reveals = document.querySelectorAll(
        '.ekskul-card, .berita-card, .timeline-item, .statistik-item, .profil-grid, .galeri-item'
    );

    reveals.forEach(el => {
        if (!el.classList.contains('reveal')) {
            el.classList.add('reveal');
        }
    });

    const windowHeight = window.innerHeight;
    const revealPoint = 100;

    reveals.forEach((el, index) => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - revealPoint) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

/* ============================================
   ANIMATED COUNTER (Statistik)
   ============================================ */
let counterAnimated = false;

function animateCounter(element, target) {
    let current = 0;
    const duration = 2000; // 2 seconds
    const stepTime = Math.abs(Math.floor(duration / target));
    const increment = target > 100 ? Math.ceil(target / 100) : 1;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = current.toLocaleString('id-ID');
    }, stepTime > 0 ? stepTime : 20);
}

function checkCounterVisibility() {
    if (counterAnimated) return;

    const statistikSection = document.getElementById('statistik');
    if (!statistikSection) return;

    const rect = statistikSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    if (rect.top < windowHeight - 100) {
        counterAnimated = true;

        const counters = document.querySelectorAll('.statistik-number');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            animateCounter(counter, target);
        });
    }
}

window.addEventListener('scroll', checkCounterVisibility);
window.addEventListener('load', checkCounterVisibility);

/* ============================================
   CONTACT FORM VALIDATION
   ============================================ */
const kontakForm = document.getElementById('kontakForm');
const formSuccess = document.getElementById('formSuccess');

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function showError(inputId, message) {
    const errorEl = document.getElementById(inputId + 'Error');
    const inputEl = document.getElementById(inputId);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) inputEl.style.borderColor = 'var(--danger)';
}

function clearError(inputId) {
    const errorEl = document.getElementById(inputId + 'Error');
    const inputEl = document.getElementById(inputId);
    if (errorEl) errorEl.textContent = '';
    if (inputEl) inputEl.style.borderColor = '#E2E8F0';
}

// Real-time validation
document.getElementById('nama').addEventListener('input', function() {
    if (this.value.trim().length >= 3) {
        clearError('nama');
    }
});

document.getElementById('email').addEventListener('input', function() {
    if (validateEmail(this.value.trim())) {
        clearError('email');
    }
});

document.getElementById('pesan').addEventListener('input', function() {
    if (this.value.trim().length >= 10) {
        clearError('pesan');
    }
});

kontakForm.addEventListener('submit', function(e) {
    e.preventDefault();

    let isValid = true;

    // Nama validation
    const nama = document.getElementById('nama').value.trim();
    if (nama.length < 3) {
        showError('nama', 'Nama minimal 3 karakter');
        isValid = false;
    } else {
        clearError('nama');
    }

    // Email validation
    const email = document.getElementById('email').value.trim();
    if (!email) {
        showError('email', 'Email wajib diisi');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('email', 'Format email tidak valid');
        isValid = false;
    } else {
        clearError('email');
    }

    // Pesan validation
    const pesan = document.getElementById('pesan').value.trim();
    if (pesan.length < 10) {
        showError('pesan', 'Pesan minimal 10 karakter');
        isValid = false;
    } else {
        clearError('pesan');
    }

    if (isValid) {
        // Hide form, show success
        kontakForm.style.display = 'none';
        formSuccess.style.display = 'block';

        // Reset after 5 seconds
        setTimeout(() => {
            kontakForm.reset();
            kontakForm.style.display = 'block';
            formSuccess.style.display = 'none';
        }, 5000);
    }
});

/* ============================================
   BACK TO TOP BUTTON
   ============================================ */
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

/* ============================================
   TILT EFFECT ON EKSKUL CARDS (Vanilla JS)
   ============================================ */
document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

/* ============================================
   CLOSE MOBILE MENU ON OUTSIDE CLICK
   ============================================ */
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !burgerMenu.contains(e.target)) {
        burgerMenu.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

/* ============================================
   INITIAL LOAD
   ============================================ */
window.addEventListener('load', () => {
    // Ensure navbar state is correct
    updateActiveLink();
    revealOnScroll();
    checkCounterVisibility();
});