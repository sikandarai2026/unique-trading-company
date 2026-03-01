/* 
   Unique Trading Company - General Interactions
*/

// Hero Slider Logic
const heroSlides = document.querySelectorAll('#heroSlider .slide');
let currentHeroSlide = 0;

function nextHeroSlide() {
    if (heroSlides.length === 0) return;
    heroSlides[currentHeroSlide].classList.remove('active');
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
    heroSlides[currentHeroSlide].classList.add('active');
}

if (heroSlides.length > 0) {
    setInterval(nextHeroSlide, 5000);
}

// Testimonial Slider Logic
const testimonialSlides = document.querySelectorAll('#testimonialSlider .testimonial-slide');
let currentTestimonial = 0;

function nextTestimonial() {
    if (testimonialSlides.length === 0) return;
    testimonialSlides[currentTestimonial].classList.remove('active');
    currentTestimonial = (currentTestimonial + 1) % testimonialSlides.length;
    testimonialSlides[currentTestimonial].classList.add('active');
}

if (testimonialSlides.length > 0) {
    setInterval(nextTestimonial, 4000);
}

// Newsletter Mock Submission
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input').value;
        alert(`Thank you for joining our newsletter, ${email}!`);
        e.target.reset();
    });
}

// Navbar transparency toggle
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
        nav.style.backgroundColor = 'rgba(27, 38, 59, 1)'; // Solid Dark Navy
    } else {
        nav.classList.remove('scrolled');
        nav.style.backgroundColor = 'transparent';
    }
});


// Form Submission Handling (Mock)
const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simple visual feedback
        const btn = e.target.querySelector('button');
        const originalText = btn.innerText;

        btn.innerText = 'Sending Request...';
        btn.style.opacity = '0.7';
        btn.disabled = true;

        setTimeout(() => {
            alert('Thank you for your inquiry! Unique Trading Company will contact you shortly with a formal quote.');
            btn.innerText = originalText;
            btn.style.opacity = '1';
            btn.disabled = false;
            e.target.reset();
        }, 1500);
    });
}

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
