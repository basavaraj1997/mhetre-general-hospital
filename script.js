// ========== Header Scroll Effect ==========
const header = document.getElementById('header');
const stickyCta = document.getElementById('sticky-cta');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    // Show sticky CTA after scrolling past 300px
    if (stickyCta && window.scrollY > 300) {
        stickyCta.classList.add('visible');
    } else if (stickyCta) {
        stickyCta.classList.remove('visible');
    }
});

// ========== Mobile Menu Toggle ==========
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('nav-mobile');

if (hamburger && navMobile) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMobile.classList.toggle('open');
    });

    // Close mobile menu on link click
    navMobile.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMobile.classList.remove('open');
        });
    });
}

// ========== Smooth Scroll for anchor links ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ========== Animate Stats Counter ==========
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        updateCounter();
    });
}

// ========== Intersection Observer for Animations ==========
const observerOptions = { threshold: 0.05, rootMargin: '0px 0px -10px 0px' };
let statsAnimated = false;

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.closest('.about-section') && !statsAnimated) {
                statsAnimated = true;
                animateCounters();
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .service-card, .facility-card, .doctor-card, .contact-info-card, .about-content, .stat-item, .overview-panel').forEach(el => {
    el.classList.add('animate-on-scroll');
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
        el.classList.add('visible');
        if (el.closest('.about-section') && !statsAnimated) {
            statsAnimated = true;
            animateCounters();
        }
    }
    observer.observe(el);
});

// ========== Appointment Form ==========
const form = document.getElementById('appointment-form');
const successMsg = document.getElementById('form-success');
const errorMsg = document.getElementById('form-error');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const name = formData.get('fullName');
        const phone = formData.get('phone');

        if (name && phone) {
            form.style.display = 'none';
            successMsg.classList.remove('hidden');
            errorMsg.classList.add('hidden');
        } else {
            errorMsg.classList.remove('hidden');
        }
    });
}
