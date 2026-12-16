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
        
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        // Emails the request to the business inbox through Web3Forms (web3forms.com)
        const chosen = function(id) {
            const select = document.getElementById(id);
            return select.value ? select.options[select.selectedIndex].text : 'Not given';
        };

        // The email service can be slow, so ask customers to wait
        formMessage.style.display = 'none';
        const slowNotice = setTimeout(function() {
            formMessage.textContent = 'Still sending. This can take a minute or two, so please keep this page open.';
            formMessage.className = 'form-message waiting';
            formMessage.style.display = 'block';
        }, 4000);

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
                access_key: contactForm.elements.access_key.value,
                subject: 'Estimate request from ' + formData.firstName + ' ' + formData.lastName,
                from_name: 'NZ Home Improvement website',
                botcheck: contactForm.elements.botcheck.checked,
                name: formData.firstName + ' ' + formData.lastName,
                email: formData.email,
                phone: formData.phone,
                'Property address': formData.address || 'Not given',
                'Type of service': chosen('serviceType'),
                'Project details': formData.projectDetails,
                'Estimated budget': chosen('budget'),
                'Start time': chosen('timeline')
            })
        }).finally(function() {
            clearTimeout(slowNotice);
        }).then(function(response) {
            return response.json().then(function(result) {
                if (!response.ok || String(result.success) !== 'true') {
                    throw new Error(result.message || 'Form was not sent');
                }
            });
        }).then(function() {
            showMessage('Thank you! Your request has been sent. We\'ll contact you within 24 hours.', 'success');
            contactForm.reset();
        }).catch(function(error) {
            // Never tell a customer it was sent when it was not. Keep what they typed.
            console.error('Contact form:', error.message);
            formMessage.textContent = 'Sorry, your request did not go through. Please call (562) 685-1969 or email info@nzhomeimprovements.com.';
            formMessage.className = 'form-message error';
            formMessage.style.display = 'block';
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }).finally(function() {
            submitButton.textContent = originalButtonText;
            submitButton.disabled = false;
        });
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

// Project photo galleries: each project card opens its photos full screen
(function() {
    const cards = document.querySelectorAll('.project-card[data-photos]');
    if (!cards.length || !window.HTMLDialogElement) return;

    const dialog = document.createElement('dialog');
    dialog.className = 'gallery';
    dialog.setAttribute('aria-labelledby', 'galleryTitle');
    dialog.innerHTML =
        '<div class="gallery-head"><h2 class="gallery-title" id="galleryTitle"></h2>' +
        '<button type="button" class="gallery-close" aria-label="Close photos">&times;</button></div>' +
        '<div class="gallery-stage"><img alt="">' +
        '<button type="button" class="gallery-prev" aria-label="Previous photo">&lsaquo;</button>' +
        '<button type="button" class="gallery-next" aria-label="Next photo">&rsaquo;</button></div>' +
        '<p class="gallery-text" aria-live="polite"><span class="gallery-label"></span>' +
        '<span class="gallery-caption"></span><span class="gallery-count"></span></p>' +
        '<div class="gallery-thumbs"></div>';
    document.body.appendChild(dialog);

    const find = function(name) { return dialog.querySelector('.gallery-' + name); };
    const image = dialog.querySelector('.gallery-stage img');
    const thumbs = find('thumbs');
    let photos = [];
    let current = 0;

    function show(index) {
        current = (index + photos.length) % photos.length;
        const photo = photos[current];
        image.src = photo.src;
        image.alt = photo.caption;
        find('label').textContent = photo.stage;
        find('label').hidden = !photo.stage;
        find('caption').textContent = photo.caption;
        find('count').textContent = (current + 1) + ' of ' + photos.length;
        Array.from(thumbs.children).forEach(function(thumb, i) {
            thumb.setAttribute('aria-current', i === current);
            if (i === current) thumb.scrollIntoView({ block: 'nearest', inline: 'center' });
        });
    }

    function open(card, index) {
        photos = JSON.parse(card.dataset.photos);
        find('title').textContent = card.dataset.title;
        thumbs.textContent = '';
        photos.forEach(function(photo, i) {
            const thumb = document.createElement('button');
            const picture = document.createElement('img');
            thumb.type = 'button';
            thumb.setAttribute('aria-label', 'Photo ' + (i + 1) + ': ' + photo.caption);
            picture.src = photo.src;
            picture.alt = '';
            thumb.append(picture, photo.stage);
            thumb.addEventListener('click', function() { show(i); });
            thumbs.appendChild(thumb);
        });
        const single = photos.length < 2;
        thumbs.hidden = find('prev').hidden = find('next').hidden = find('count').hidden = single;
        dialog.showModal();
        document.documentElement.style.overflow = 'hidden';
        show(index);
    }

    cards.forEach(function(card) {
        card.querySelector('.gallery-open').addEventListener('click', function() { open(card, 0); });
        card.querySelectorAll('figure').forEach(function(figure) {
            figure.addEventListener('click', function() { open(card, Number(figure.dataset.index)); });
        });
    });

    find('close').addEventListener('click', function() { dialog.close(); });
    find('prev').addEventListener('click', function() { show(current - 1); });
    find('next').addEventListener('click', function() { show(current + 1); });
    dialog.addEventListener('close', function() { document.documentElement.style.overflow = ''; });
    dialog.addEventListener('keydown', function(event) {
        if (event.key === 'ArrowLeft') show(current - 1);
        if (event.key === 'ArrowRight') show(current + 1);
    });

    // Swipe left or right on phones
    let startX = null;
    const stage = find('stage');
    stage.addEventListener('touchstart', function(event) {
        startX = event.touches.length === 1 ? event.touches[0].clientX : null;
    }, { passive: true });
    stage.addEventListener('touchend', function(event) {
        if (startX === null || photos.length < 2) return;
        const moved = event.changedTouches[0].clientX - startX;
        startX = null;
        if (Math.abs(moved) > 50) show(current + (moved < 0 ? 1 : -1));
    }, { passive: true });
})();
