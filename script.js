// Mobile menu
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
const navClose = document.getElementById('navClose');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
});

navClose.addEventListener('click', () => {
    hamburger.classList.remove('active');
    nav.classList.remove('open');
});

// Close nav when clicking a link
nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('open');
    });
});

// Header scroll shadow
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
});

// Testimonial slider
const track = document.getElementById('testimonialTrack');
const dotsContainer = document.getElementById('testimonialDots');
const cards = track.querySelectorAll('.testimonial-card');
let currentIndex = 0;
let autoplayInterval;

function createDots() {
    cards.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'testimonial-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Testimonial ' + (i + 1));
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });
}

function goToSlide(index) {
    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dotsContainer.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });
    resetAutoplay();
}

function nextSlide() {
    goToSlide((currentIndex + 1) % cards.length);
}

function startAutoplay() {
    autoplayInterval = setInterval(nextSlide, 5000);
}

function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
}

createDots();
startAutoplay();

// Pause autoplay on hover
const slider = document.getElementById('testimonialSlider');
slider.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
slider.addEventListener('mouseleave', startAutoplay);

// Touch/swipe support
let touchStartX = 0;
let touchEndX = 0;

slider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

slider.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
        if (diff > 0 && currentIndex < cards.length - 1) {
            goToSlide(currentIndex + 1);
        } else if (diff < 0 && currentIndex > 0) {
            goToSlide(currentIndex - 1);
        }
    }
}, { passive: true });
