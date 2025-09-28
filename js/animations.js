/* ====================
   EMERALD PEARLAND EVENTS - ANIMATIONS CONTROLLER
   Premium animations and scroll effects
   ==================== */

// Animation state
let animationObserver = null;
let isReducedMotion = false;
let performanceMode = false;

// Initialize Animation System
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimationSystem();
});

function initializeAnimationSystem() {
    // Check for reduced motion preference
    checkReducedMotionPreference();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Initialize hover effects
    initializeHoverEffects();
    
    // Initialize entrance animations
    initializeEntranceAnimations();
    
    // Initialize counter animations
    initializeCounterAnimations();
    
    // Initialize typewriter effects
    initializeTypewriterEffects();
    
    // Initialize particle effects
    initializeParticleEffects();
    
    // Initialize parallax effects
    initializeParallaxEffects();
    
    console.log('Animation system initialized');
}

function checkReducedMotionPreference() {
    isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (isReducedMotion) {
        document.body.classList.add('reduced-motion');
        console.log('Reduced motion preference detected');
    }
    
    // Listen for changes
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => {
        isReducedMotion = e.matches;
        if (isReducedMotion) {
            document.body.classList.add('reduced-motion');
        } else {
            document.body.classList.remove('reduced-motion');
        }
    });
}

function initializeScrollAnimations() {
    if (isReducedMotion) return;
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Add animation classes
                if (element.classList.contains('scroll-reveal')) {
                    element.classList.add('revealed');
                }
                
                if (element.classList.contains('animate-on-scroll')) {
                    element.classList.add('animated');
                }
                
                // Staggered animations
                if (element.classList.contains('stagger-children')) {
                    animateStaggeredChildren(element);
                }
                
                // Counter animations
                if (element.classList.contains('counter')) {
                    animateCounter(element);
                }
                
                // Progress bars
                if (element.classList.contains('progress-bar')) {
                    animateProgressBar(element);
                }
                
                // Stop observing after animation
                animationObserver.unobserve(element);
            }
        });
    }, observerOptions);
    
    // Observe all animatable elements
    const animatableElements = document.querySelectorAll(`
        .scroll-reveal,
        .animate-on-scroll,
        .fade-in-up,
        .fade-in-left,
        .fade-in-right,
        .scale-in,
        .counter,
        .progress-bar,
        .stagger-children
    `);
    
    animatableElements.forEach(el => {
        animationObserver.observe(el);
    });
}

function initializeHoverEffects() {
    if (isReducedMotion) return;
    
    // Add hover classes to interactive elements
    const hoverElements = document.querySelectorAll(`
        .btn-primary,
        .btn-secondary,
        .gallery-item,
        .highlight-item,
        .contact-item,
        .social-link,
        .nav-link
    `);
    
    hoverElements.forEach(element => {
        // Add ripple effect to buttons
        if (element.classList.contains('btn-primary') || element.classList.contains('btn-secondary')) {
            element.classList.add('btn-ripple');
        }
        
        // Add hover lift to cards
        if (element.classList.contains('highlight-item') || element.classList.contains('gallery-item')) {
            element.classList.add('hover-lift');
        }
        
        // Add glow effect to interactive elements
        if (element.classList.contains('social-link')) {
            element.classList.add('hover-glow');
        }
    });
}

function initializeEntranceAnimations() {
    if (isReducedMotion) return;
    
    // Hero section animations
    const heroElements = document.querySelectorAll('.hero-content > *');
    heroElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.2}s`;
        element.classList.add('fade-in-up');
    });
    
    // Staggered list animations
    const staggerLists = document.querySelectorAll('.stagger-children');
    staggerLists.forEach(list => {
        const children = list.children;
        Array.from(children).forEach((child, index) => {
            child.style.animationDelay = `${index * 0.1}s`;
            child.classList.add('fade-in-up');
        });
    });
}

function animateStaggeredChildren(parent) {
    const children = parent.children;
    Array.from(children).forEach((child, index) => {
        setTimeout(() => {
            child.classList.add('fade-in-up', 'animated');
        }, index * 100);
    });
}

function animateCounter(element) {
    const target = parseInt(element.dataset.count || element.textContent);
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(start + (target - start) * easeOutQuart);
        
        element.textContent = current.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    }
    
    requestAnimationFrame(updateCounter);
}

function animateProgressBar(element) {
    const fill = element.querySelector('.progress-fill');
    const percentage = element.dataset.percentage || 100;
    
    if (fill) {
        setTimeout(() => {
            fill.style.transform = `translateX(-${100 - percentage}%)`;
        }, 500);
    }
}

function initializeCounterAnimations() {
    // Add counter data if not present
    const counterElements = document.querySelectorAll('.counter');
    counterElements.forEach(element => {
        if (!element.dataset.count) {
            element.dataset.count = element.textContent;
        }
    });
}

function initializeTypewriterEffects() {
    if (isReducedMotion) return;
    
    const typewriterElements = document.querySelectorAll('.typewriter');
    typewriterElements.forEach(element => {
        const text = element.textContent;
        const speed = parseInt(element.dataset.speed) || 50;
        
        element.textContent = '';
        element.style.borderRight = '2px solid var(--primary-gold)';
        
        let index = 0;
        const timer = setInterval(() => {
            element.textContent = text.slice(0, index + 1);
            index++;
            
            if (index >= text.length) {
                clearInterval(timer);
                // Optional: remove cursor after typing
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        }, speed);
    });
}

function initializeParticleEffects() {
    if (isReducedMotion || performanceMode) return;
    
    const particleContainers = document.querySelectorAll('.particles');
    particleContainers.forEach(container => {
        createParticles(container);
    });
}

function createParticles(container) {
    const particleCount = parseInt(container.dataset.count) || 50;
    const colors = ['var(--primary-gold)', 'var(--light-gold)', 'rgba(212, 175, 55, 0.5)'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 4 + 2;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const animationDuration = Math.random() * 10 + 5;
        const left = Math.random() * 100;
        const delay = Math.random() * animationDuration;
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            left: ${left}%;
            animation-duration: ${animationDuration}s;
            animation-delay: ${delay}s;
        `;
        
        container.appendChild(particle);
    }
}

function initializeParallaxEffects() {
    if (isReducedMotion || performanceMode) return;
    
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    if (parallaxElements.length === 0) return;
    
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.dataset.parallax) || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick, { passive: true });
}

// Scroll-triggered animations for specific sections
function initializeSectionAnimations() {
    if (isReducedMotion) return;
    
    const sections = document.querySelectorAll('section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const section = entry.target;
                
                // Add section-specific animations
                switch (section.id) {
                    case 'about':
                        animateAboutSection(section);
                        break;
                    case 'services':
                        animateServicesSection(section);
                        break;
                    case 'gallery':
                        animateGallerySection(section);
                        break;
                    case 'contact':
                        animateContactSection(section);
                        break;
                }
                
                sectionObserver.unobserve(section);
            }
        });
    }, { threshold: 0.2 });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

function animateAboutSection(section) {
    const highlights = section.querySelectorAll('.highlight-item');
    highlights.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('scale-in-bounce');
        }, index * 200);
    });
}

function animateServicesSection(section) {
    const tableRows = section.querySelectorAll('tbody tr');
    tableRows.forEach((row, index) => {
        setTimeout(() => {
            row.classList.add('slide-in-left');
        }, index * 50);
    });
}

function animateGallerySection(section) {
    const galleryItems = section.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('scale-in');
        }, index * 100);
    });
}

function animateContactSection(section) {
    const contactItems = section.querySelectorAll('.contact-item');
    contactItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add('fade-in-left');
        }, index * 150);
    });
}

// Loading screen animation
function initializeLoadingAnimation() {
    const loadingOverlay = document.getElementById('loadingOverlay');
    if (!loadingOverlay) return;
    
    // Add animation to loading elements
    const spinner = loadingOverlay.querySelector('.spinner');
    const loadingText = loadingOverlay.querySelector('p');
    
    if (spinner) {
        spinner.style.animation = 'spin 1s linear infinite';
    }
    
    if (loadingText && !isReducedMotion) {
        loadingText.style.animation = 'pulse 1.5s ease-in-out infinite';
    }
}

// Performance optimization
function enablePerformanceMode() {
    performanceMode = true;
    document.body.classList.add('performance-mode');
    
    // Disable heavy animations
    if (animationObserver) {
        animationObserver.disconnect();
    }
    
    // Remove particle effects
    const particles = document.querySelectorAll('.particle');
    particles.forEach(particle => particle.remove());
    
    console.log('Performance mode enabled');
}

function disablePerformanceMode() {
    performanceMode = false;
    document.body.classList.remove('performance-mode');
    
    // Re-initialize animations
    initializeScrollAnimations();
    initializeParticleEffects();
    
    console.log('Performance mode disabled');
}

// Detect low-end devices and enable performance mode
function detectDeviceCapability() {
    // Check for various performance indicators
    const isLowEndDevice = (
        navigator.hardwareConcurrency <= 2 ||
        navigator.deviceMemory <= 2 ||
        /Android.*Chrome\/[.0-9]*\s/.test(navigator.userAgent) && 
        window.devicePixelRatio < 2
    );
    
    if (isLowEndDevice) {
        enablePerformanceMode();
    }
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        initializeSectionAnimations();
        initializeLoadingAnimation();
        detectDeviceCapability();
    }, 500);
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (animationObserver) {
        animationObserver.disconnect();
    }
});

// Export animation utilities
window.EmeraldAnimations = {
    enablePerformanceMode,
    disablePerformanceMode,
    animateCounter,
    createParticles,
    isReducedMotion: () => isReducedMotion,
    isPerformanceMode: () => performanceMode
};

console.log('Animation system loaded successfully');