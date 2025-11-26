// Perfect Navigation for All Devices
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const body = document.body;

    // Mobile Menu Toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            // Toggle menu
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            
            // Prevent body scroll when menu is open on mobile
            if (window.innerWidth <= 768) {
                if (navMenu.classList.contains('active')) {
                    body.style.overflow = 'hidden';
                } else {
                    body.style.overflow = '';
                }
            }
        });

        // Close menu when clicking links
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    body.style.overflow = '';
                }
            });
        });

        // Close menu when clicking outside on mobile
        document.addEventListener('click', function(e) {
            if (window.innerWidth <= 768 && 
                navMenu.classList.contains('active') &&
                !e.target.closest('.nav-container')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                body.style.overflow = '';
            }
        });

        // Close menu on window resize
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                body.style.overflow = '';
            }
        });
    }
});



// Sticky Navigation on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'var(--white)';
        navbar.style.backdropFilter = 'none';
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Lazy loading images
document.addEventListener('DOMContentLoaded', function() {
    const lazyImages = [].slice.call(document.querySelectorAll('img.lazy'));
    
    if ('IntersectionObserver' in window) {
        let lazyImageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    let lazyImage = entry.target;
                    lazyImage.src = lazyImage.dataset.src;
                    lazyImage.classList.remove('lazy');
                    lazyImageObserver.unobserve(lazyImage);
                }
            });
        });

        lazyImages.forEach(function(lazyImage) {
            lazyImageObserver.observe(lazyImage);
        });
    }
});

// === ENHANCED CONTACT FORM HANDLING ===

// Add CSS for form errors (keep this at the bottom)
const style = document.createElement('style');
style.textContent = `
    .input-error {
        border-color: var(--primary-color) !important;
        box-shadow: 0 0 0 2px rgba(249, 115, 22, 0.1) !important;
    }
`;
document.head.appendChild(style);


let index = 0;
const heroimage = document.querySelectorAll('.heroimage');

setInterval(() => {
  heroimage[index].classList.remove('active');
  index = (index + 1) % heroimage.length;
  heroimage[index].classList.add('active');
}, 3000); // change image every 3 seconds




// Contact Form Handling for Netlify
if (document.querySelector('.contact-form')) {
    const contactForm = document.querySelector('.contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        // Don't prevent default - let Netlify handle the submission
        // Only prevent if validation fails
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        
        // Clear previous errors
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
        
        // Name validation
        if (!name) {
            showError('name', 'Please enter your name');
            isValid = false;
        }
        
        // Email validation
        if (!email || !isValidEmail(email)) {
            showError('email', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Phone validation (basic)
        if (phone && !isValidPhone(phone)) {
            showError('phone', 'Please enter a valid phone number');
            isValid = false;
        }
        
        // Message validation
        if (!message || message.length < 10) {
            showError('message', 'Please enter a message with at least 10 characters');
            isValid = false;
        }
        
        // Only prevent submission if validation fails
        if (!isValid) {
            e.preventDefault(); // Stop Netlify from submitting invalid form
        }
        
        // If validation passes, Netlify will handle the submission automatically
    });

    // Phone number formatting (optional)
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            formatPhoneNumber(this);
        });
    }

    // Character counter for message
    const messageTextarea = document.getElementById('message');
    if (messageTextarea) {
        const charCounter = document.createElement('div');
        charCounter.className = 'char-counter';
        charCounter.style.fontSize = 'var(--font-size-sm)';
        charCounter.style.color = 'var(--gray-color)';
        charCounter.style.textAlign = 'right';
        charCounter.style.marginTop = '0.5rem';
        
        messageTextarea.parentNode.appendChild(charCounter);
        
        function updateCharCounter() {
            const length = messageTextarea.value.length;
            charCounter.textContent = ${length} characters;
            
            if (length < 10) {
                charCounter.style.color = 'var(--error-color)';
            } else if (length < 50) {
                charCounter.style.color = 'var(--primary-color)';
            } else {
                charCounter.style.color = 'var(--success-color)';
            }
        }
        
        messageTextarea.addEventListener('input', updateCharCounter);
        updateCharCounter();
    }
}

// Helper Functions (keep these)
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    field.classList.add('input-error');
    
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.color = 'var(--error-color)';
    errorElement.style.fontSize = 'var(--font-size-sm)';
    errorElement.style.marginTop = '5px';
    errorElement.textContent = message;
    
    field.parentNode.appendChild(errorElement);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}

function formatPhoneNumber(input) {
    // Remove all non-digits
    let numbers = input.value.replace(/\D/g, '');
    
    // Format as (XXX) XXX-XXXX
    if (numbers.length <= 3) {
        input.value = numbers;
    } else if (numbers.length <= 6) {
        input.value = '(' + numbers.slice(0, 3) + ') ' + numbers.slice(3);
    } else {
        input.value = '(' + numbers.slice(0, 3) + ') ' + numbers.slice(3, 6) + '-' + numbers.slice(6, 10);
    }
}