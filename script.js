// ========================================
// BMW INDIA WEBSITE CLONE - JAVASCRIPT
// ========================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // HEADER SCROLL EFFECT
    // ========================================
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ========================================
    // MOBILE MENU TOGGLE
    // ========================================
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');

    // Open mobile menu
    menuToggle.addEventListener('click', function() {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close mobile menu
    mobileMenuClose.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close menu when clicking a link
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    mobileMenu.addEventListener('click', function(e) {
        if (e.target === mobileMenu) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // ========================================
    // PARALLAX EFFECT FOR HERO
    // ========================================
    const heroImage = document.querySelector('.hero-image');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.5;
        if (heroImage) {
            heroImage.style.transform = `translateY(${parallax}px)`;
        }
    });

    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only prevent default if href is not just "#"
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = target.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ========================================
    // BACK TO TOP BUTTON
    // ========================================
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ========================================
    // CALL BUTTON ANIMATION
    // ========================================
    const callButton = document.getElementById('callButton');
    
    callButton.addEventListener('click', function() {
        alert('Call us at: 1800-102-2269\n\nFor BMW India Customer Care');
    });

    // ========================================
    // INTERSECTION OBSERVER FOR ANIMATIONS
    // ========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all banner sections
    document.querySelectorAll('.banner-section').forEach(section => {
        observer.observe(section);
    });

    // Observe offers section
    const offersSection = document.querySelector('.offers-section');
    if (offersSection) {
        observer.observe(offersSection);
    }

    // ========================================
    // ACCORDION FUNCTIONALITY
    // ========================================
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        item.addEventListener('click', function() {
            // Toggle active class
            this.classList.toggle('active');
            
            // Rotate icon
            const icon = this.querySelector('.accordion-icon');
            if (this.classList.contains('active')) {
                icon.style.transform = 'translateX(10px) rotate(90deg)';
            } else {
                icon.style.transform = 'translateX(0) rotate(0)';
            }
            
            // You can add content expand functionality here
            // For now, it's just visual feedback
        });
    });

    // ========================================
    // IMAGE LAZY LOADING
    // ========================================
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                // Add loaded class for fade-in effect
                img.classList.add('loaded');
                
                observer.unobserve(img);
            }
        });
    });

    // Observe all banner images
    document.querySelectorAll('.banner-image').forEach(img => {
        imageObserver.observe(img);
    });

    // ========================================
    // SOCIAL MEDIA LINKS
    // ========================================
    const socialIcons = document.querySelectorAll('.social-icon');
    
    const socialLinks = {
        facebook: 'https://www.facebook.com/bmwindia',
        instagram: 'https://www.instagram.com/bmwindia_official/',
        youtube: 'https://www.youtube.com/user/bmwindia',
        linkedin: 'https://www.linkedin.com/company/bmw-india',
        twitter: 'https://twitter.com/bmwindia'
    };

    socialIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            const social = this.getAttribute('data-social');
            if (socialLinks[social]) {
                window.open(socialLinks[social], '_blank');
            }
        });
    });

    // ========================================
    // RIPPLE EFFECT ON BUTTONS
    // ========================================
    function createRipple(event) {
        const button = event.currentTarget;
        const circle = document.createElement('span');
        const diameter = Math.max(button.clientWidth, button.clientHeight);
        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
        circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
        circle.classList.add('ripple');

        const ripple = button.getElementsByClassName('ripple')[0];
        if (ripple) {
            ripple.remove();
        }

        button.appendChild(circle);
    }

    // Add ripple effect to action buttons
    const actionButtons = document.querySelectorAll('.action-button');
    actionButtons.forEach(button => {
        button.addEventListener('click', createRipple);
    });

    // ========================================
    // TYPING EFFECT FOR HERO TEXT
    // ========================================
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    }

    // Apply typing effect to hero title (optional - commented out by default)
    // const heroTitle = document.querySelector('.hero-content h1');
    // if (heroTitle) {
    //     const originalText = heroTitle.textContent;
    //     typeWriter(heroTitle, originalText, 150);
    // }

    // ========================================
    // MOUSE PARALLAX FOR HERO
    // ========================================
    const heroBanner = document.querySelector('.hero-banner');
    
    if (heroBanner) {
        heroBanner.addEventListener('mousemove', function(e) {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            const heroContent = this.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
            }
        });

        heroBanner.addEventListener('mouseleave', function() {
            const heroContent = this.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.transform = 'translate(0, 0)';
            }
        });
    }

    // ========================================
    // NEWSLETTER FORM SUBMISSION
    // ========================================
    const signupButton = document.querySelector('.signup-button');
    
    if (signupButton) {
        signupButton.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Simple email prompt (in production, this would be a proper form)
            const email = prompt('Enter your email address to subscribe to BMW India newsletter:');
            
            if (email && email.includes('@')) {
                alert('Thank you for subscribing! You will receive updates from BMW India at ' + email);
            } else if (email) {
                alert('Please enter a valid email address.');
            }
        });
    }

    // ========================================
    // CARD HOVER EFFECTS
    // ========================================
    const actionCards = document.querySelectorAll('.action-card');
    
    actionCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // ========================================
    // COUNTER ANIMATION FOR STATS
    // ========================================
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }

    // Example usage (if you have stat counters):
    // const statElements = document.querySelectorAll('.stat-number');
    // statElements.forEach(element => {
    //     const target = parseInt(element.getAttribute('data-target'));
    //     animateCounter(element, target);
    // });

    // ========================================
    // KEYBOARD NAVIGATION IMPROVEMENTS
    // ========================================
    document.addEventListener('keydown', function(e) {
        // ESC key to close mobile menu
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        // Arrow keys for navigation (optional)
        if (e.key === 'ArrowUp' && window.scrollY > 0) {
            window.scrollBy({ top: -100, behavior: 'smooth' });
        }
        if (e.key === 'ArrowDown') {
            window.scrollBy({ top: 100, behavior: 'smooth' });
        }
    });

    // ========================================
    // PERFORMANCE MONITORING
    // ========================================
    window.addEventListener('load', function() {
        console.log('BMW India Website Clone - Loaded Successfully');
        console.log('Page Load Time:', performance.now().toFixed(2) + 'ms');
    });

    // ========================================
    // VISIBILITY CHANGE HANDLER
    // ========================================
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // Pause animations when tab is not visible
            console.log('Tab hidden - pausing animations');
        } else {
            // Resume animations when tab becomes visible
            console.log('Tab visible - resuming animations');
        }
    });

    // ========================================
    // CONSOLE WELCOME MESSAGE
    // ========================================
    console.log('%c🚗 BMW India Website Clone', 'color: #1a4d8f; font-size: 24px; font-weight: bold;');
    console.log('%cBuilt with HTML, CSS & JavaScript', 'color: #16a085; font-size: 14px;');
    console.log('%c© 2025 - Educational Purpose Only', 'color: #666; font-size: 12px;');

    // ========================================
    // IMAGE PRELOADING
    // ========================================
    const imageUrls = [
        'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920&h=1080&fit=crop&q=80',
        'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&h=500&fit=crop&q=80',
        'https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=1200&h=400&fit=crop&q=80'
    ];

    function preloadImages(urls) {
        urls.forEach(url => {
            const img = new Image();
            img.src = url;
        });
    }

    // Preload images after initial page load
    setTimeout(() => {
        preloadImages(imageUrls);
    }, 1000);

    // ========================================
    // ERROR HANDLING
    // ========================================
    window.addEventListener('error', function(e) {
        console.error('Error occurred:', e.message);
    });

});

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Debounce function for performance optimization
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

// Throttle function for scroll events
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

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Get random number between min and max
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Format currency in Indian Rupees
function formatINR(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(amount);
}

// ========================================
// EXPORT FUNCTIONS (if using modules)
// ========================================
// export { debounce, throttle, isInViewport, getRandomNumber, formatINR };
