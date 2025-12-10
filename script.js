// ==========================================================================
// MAIN INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initContactForm();
    initScrollAnimations();
    initBackToTop();
    initStatsCounter();
    initGalleryLightbox();
    initStudentInfo();
    
    // Set current year in footer
    document.querySelector('.footer-bottom p').innerHTML = 
        document.querySelector('.footer-bottom p').innerHTML.replace('2024', new Date().getFullYear());
});

// ==========================================================================
// NAVIGATION
// ==========================================================================
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // Toggle mobile menu
    menuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
        this.setAttribute('aria-expanded', this.classList.contains('active'));
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink(sections, navLinks);
    });
}

function updateActiveNavLink(sections, navLinks) {
    let current = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ==========================================================================
// CONTACT FORM
// ==========================================================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formSuccess = document.getElementById('formSuccess');
    
    // Validation patterns
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const namePattern = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,50}$/;
    
    // Real-time validation
    nameInput.addEventListener('input', () => validateField(nameInput, namePattern, 'Por favor ingresa un nombre válido (2-50 caracteres)'));
    emailInput.addEventListener('input', () => validateField(emailInput, emailPattern, 'Por favor ingresa un email válido'));
    messageInput.addEventListener('input', () => validateField(messageInput, /.+/s, 'Por favor ingresa un mensaje'));
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateField(nameInput, namePattern, 'Por favor ingresa un nombre válido (2-50 caracteres)');
        const isEmailValid = validateField(emailInput, emailPattern, 'Por favor ingresa un email válido');
        const isMessageValid = validateField(messageInput, /.+/s, 'Por favor ingresa un mensaje');
        const isPrivacyChecked = document.getElementById('privacy').checked;
        
        if (isNameValid && isEmailValid && isMessageValid && isPrivacyChecked) {
            // Simulate form submission
            simulateFormSubmission(form, formSuccess);
        } else if (!isPrivacyChecked) {
            alert('Por favor acepta la política de privacidad');
        }
    });
}

function validateField(input, pattern, errorMessage) {
    const errorElement = document.getElementById(`${input.id}Error`);
    const isValid = pattern.test(input.value.trim());
    
    if (isValid) {
        input.style.borderColor = '#10b981';
        errorElement.style.display = 'none';
    } else {
        input.style.borderColor = '#dc2626';
        errorElement.textContent = errorMessage;
        errorElement.style.display = 'block';
    }
    
    return isValid;
}

function simulateFormSubmission(form, successElement) {
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset form
        form.reset();
        
        // Show success message
        successElement.style.display = 'block';
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successElement.style.display = 'none';
        }, 5000);
    }, 1500);
}

// ==========================================================================
// SCROLL ANIMATIONS
// ==========================================================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    if (animatedElements.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });
    
    animatedElements.forEach(el => observer.observe(el));
}

// ==========================================================================
// BACK TO TOP BUTTON
// ==========================================================================
function initBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==========================================================================
// STATS COUNTER
// ==========================================================================
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    
    if (stats.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => observer.observe(stat));
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const suffix = element.textContent.replace(/[0-9.]/g, '');
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepValue = target / steps;
    let current = 0;
    
    const timer = setInterval(() => {
        current += stepValue;
        
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (element.getAttribute('data-count').includes('.')) {
            element.textContent = current.toFixed(1) + suffix;
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, duration / steps);
}

// ==========================================================================
// GALLERY LIGHTBOX
// ==========================================================================
function initGalleryLightbox() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            const imgAlt = this.querySelector('img').alt;
            const title = this.querySelector('h3').textContent;
            const description = this.querySelector('p').textContent;
            
            openLightbox(imgSrc, imgAlt, title, description);
        });
    });
}

function openLightbox(src, alt, title, description) {
    // Create lightbox overlay
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close" aria-label="Cerrar lightbox">
                <i class="fas fa-times"></i>
            </button>
            <img src="${src}" alt="${alt}" class="lightbox-image">
            <div class="lightbox-info">
                <h3>${title}</h3>
                <p>${description}</p>
            </div>
        </div>
    `;
    
    // Add styles for lightbox
    const style = document.createElement('style');
    style.textContent = `
        .lightbox {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
        }
        
        .lightbox-content {
            position: relative;
            max-width: 90%;
            max-height: 90%;
            animation: zoomIn 0.3s ease;
        }
        
        .lightbox-close {
            position: absolute;
            top: -40px;
            right: 0;
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            padding: 0.5rem;
        }
        
        .lightbox-image {
            max-width: 100%;
            max-height: 70vh;
            border-radius: 12px;
        }
        
        .lightbox-info {
            color: white;
            padding: 1rem;
            text-align: center;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes zoomIn {
            from { transform: scale(0.9); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(lightbox);
    
    // Close lightbox on click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox || e.target.closest('.lightbox-close')) {
            document.body.removeChild(lightbox);
            document.head.removeChild(style);
        }
    });
    
    // Close with Escape key
    document.addEventListener('keydown', function closeOnEscape(e) {
        if (e.key === 'Escape') {
            document.body.removeChild(lightbox);
            document.head.removeChild(style);
            document.removeEventListener('keydown', closeOnEscape);
        }
    });
}

// ==========================================================================
// PERFORMANCE OPTIMIZATIONS
// ==========================================================================
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for resize events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ==========================================================================
// ADDITIONAL ENHANCEMENTS
// ==========================================================================
// Preload critical images
function preloadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        const src = img.getAttribute('src');
        if (src) {
            const image = new Image();
            image.src = src;
        }
    });
}

// Initialize image preloading
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
} else {
    // Fallback for browsers without IntersectionObserver
    preloadImages();
}

// ==========================================================================
// STUDENT INFO TOGGLES (UPDS corner badges)
// ==========================================================================
function initStudentInfo() {
    const toggles = document.querySelectorAll('.student-toggle');

    toggles.forEach(btn => {
        const info = btn.nextElementSibling;
        // Ensure proper initial aria state
        btn.setAttribute('aria-expanded', 'false');
        if (info) info.setAttribute('aria-hidden', 'true');

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', String(!expanded));
            if (info) info.setAttribute('aria-hidden', String(expanded));
        });
    });

    // Close panels when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.corner-badge')) {
            document.querySelectorAll('.student-toggle[aria-expanded="true"]').forEach(btn => {
                btn.setAttribute('aria-expanded', 'false');
                const info = btn.nextElementSibling;
                if (info) info.setAttribute('aria-hidden', 'true');
            });
        }
    });

    // Close with Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.student-toggle[aria-expanded="true"]').forEach(btn => {
                btn.setAttribute('aria-expanded', 'false');
                const info = btn.nextElementSibling;
                if (info) info.setAttribute('aria-hidden', 'true');
            });
        }
    });
}