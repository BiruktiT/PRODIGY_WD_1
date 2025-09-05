// Select the navbar
const navbar = document.querySelector('.navbar');

// Listen for scroll events
window.addEventListener('scroll', function() {
    // Check if page is scrolled more than 100px
    if (window.scrollY > 100) {
        // Add scrolled class to navbar
        navbar.classList.add('scrolled');
    } else {
        // Remove scrolled class from navbar
        navbar.classList.remove('scrolled');
    }
});

// Add event listeners for each nav link for additional interactivity
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    // Add event listener for mouseenter
    link.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
    
    // Add event listener for mouseleave
    link.addEventListener('mouseleave', function() {
        this.style.transition = 'all 0.3s ease';
    });
    
    // Smooth scrolling for anchor links
    link.addEventListener('click', function(e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Form submission handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
}

// Newsletter form handling
const newsletterForm = document.querySelector('.footer-newsletter form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        if (emailInput.value) {
            alert('Thank you for subscribing to our newsletter!');
            emailInput.value = '';
        }
    });
}