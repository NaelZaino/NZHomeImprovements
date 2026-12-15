// NZ Home Improvement - Main JavaScript

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            this.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const isClickInsideMenu = navMenu.contains(event.target);
            const isClickOnToggle = mobileMenuToggle.contains(event.target);
            
            if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            }
        });
    }
});

// Project Filters
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter projects
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hidden');
                    // Add fade-in animation
                    card.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            serviceType: document.getElementById('serviceType').value,
            projectDetails: document.getElementById('projectDetails').value,
            budget: document.getElementById('budget').value,
            timeline: document.getElementById('timeline').value
        };
        
        // Validate form
        if (!formData.firstName || !formData.lastName || !formData.email || 
            !formData.phone || !formData.serviceType || !formData.projectDetails) {
            showMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Here you would typically send the form data to a server
        // For now, we'll simulate a successful submission
        
        // Show loading state
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        // Simulate server request
        setTimeout(() => {
            // Show success message
            showMessage('Thank you! Your request has been received. We\'ll contact you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
            
            // Log form data to console (for demonstration)
            console.log('Form submitted with data:', formData);
            
            // In a real application, you would send this data to your server or email service
            // Example using mailto (opens user's email client):
            // window.location.href = `mailto:info@nzhomeimprovements.com?subject=Estimate Request from ${formData.firstName} ${formData.lastName}&body=${encodeURIComponent(JSON.stringify(formData, null, 2))}`;
            
        }, 1500);
    });
}

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = 'form-message ' + type;
    formMessage.style.display = 'block';
    
    // Scroll to message
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // Hide message after 5 seconds for error messages
    if (type === 'error') {
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
}

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId !== '#' && targetId !== '') {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.service-card, .feature, .value-card, .project-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .project-card.hidden {
        display: none;
    }
`;
document.head.appendChild(style);

// Phone number formatting (optional enhancement)
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) {
            value = value.slice(0, 10);
        }
        
        if (value.length >= 6) {
            value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`;
        } else if (value.length >= 3) {
            value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
        }
        
        e.target.value = value;
    });
}

// Log page load for analytics (you can integrate Google Analytics here)
console.log('NZ Home Improvement website loaded successfully');

// Before / After comparison sliders
document.querySelectorAll('.ba-slider').forEach(function(slider) {
    const range = slider.querySelector('.ba-range');
    if (!range) return;
    const update = function() {
        slider.style.setProperty('--pos', range.value + '%');
    };
    range.addEventListener('input', update);
    update();
});

// Home hero: blueprint-to-reality crossfade animation
(function() {
    const a = document.getElementById('heroSceneA');
    const b = document.getElementById('heroSceneB');
    const btn = document.getElementById('heroAnimToggle');
    if (!a || !b || !btn) return;

    const frames = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => 'images/hero/blueprint-' + n + '.jpg');
    const last = frames.length - 1;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = 8000;
    // Time (ms) each frame starts; the final finished room holds, then fades back to the blueprint
    const stops = [0, 550, 1100, 1650, 2200, 2750, 3300, 3850, 4400, 6500, 8000];
    let elapsed = 0, prev = null, raf = 0, running = false;

    const images = frames.map(src => { const im = new Image(); im.src = src; return im; });

    function render(t) {
        let k = 0;
        while (k < stops.length - 2 && t >= stops[k + 1]) k++;
        const from = Math.min(k, last);
        const to = k < last ? k + 1 : (k === last ? last : 0);
        let u = (t - stops[k]) / (stops[k + 1] - stops[k]);
        u = u * u * (3 - 2 * u);
        if (a.getAttribute('src') !== frames[from]) a.src = frames[from];
        if (b.getAttribute('src') !== frames[to]) b.src = frames[to];
        b.style.opacity = u;
    }

    function tick(now) {
        if (!running) return;
        if (prev !== null) elapsed = (elapsed + now - prev) % duration;
        prev = now;
        render(elapsed);
        raf = requestAnimationFrame(tick);
    }

    function play() {
        if (running) return;
        running = true;
        prev = null;
        btn.textContent = 'Pause animation';
        raf = requestAnimationFrame(tick);
    }

    function pause() {
        running = false;
        cancelAnimationFrame(raf);
        btn.textContent = 'Play animation';
    }

    btn.addEventListener('click', () => running ? pause() : play());

    if (reduced) {
        a.src = frames[last];
        pause();
        return;
    }
    Promise.all(images.map(im => im.decode().catch(() => {}))).then(play);
})();
