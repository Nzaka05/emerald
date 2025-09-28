/* ====================
   EMERALD PEARLAND EVENTS - MAIN JAVASCRIPT
   Creating Moments, Delivering Excellence
   ==================== */

// Services Data
window.EmeraldEvents = window.EmeraldEvents || {};
window.EmeraldEvents.servicesData = [
    { name: 'Airport Pickups', company: 3500, catered: 3500, category: 'transport' },
    { name: 'Birthday Parties', company: 3000, catered: 2500, category: 'celebration' },
    { name: 'Brand Ambassadors', company: 4000, catered: 3500, category: 'marketing' },
    { name: 'Club Hostesses', company: 2500, catered: 2000, category: 'entertainment' },
    { name: 'Cover Models', company: 6000, catered: 6000, category: 'modeling' },
    { name: 'Event Hostesses', company: 3000, catered: 2500, category: 'hosting' },
    { name: 'Launches', company: 3500, catered: 3000, category: 'corporate' },
    { name: 'Protocol', company: 3500, catered: 3000, category: 'corporate' },
    { name: 'Registry', company: 3000, catered: 2500, category: 'ceremony' },
    { name: 'Vixens', company: 6000, catered: 6000, category: 'entertainment' },
    { name: 'Weddings / Uthonis / Burials', company: 3500, catered: 3000, category: 'ceremony' },
    { name: 'Corporate Events', company: 5000, catered: 4000, category: 'corporate' },
    { name: 'Waiters / Waitresses', company: 2500, catered: 2000, category: 'service' },
    { name: 'Chauffeur / Bouncers', company: 6000, catered: 5000, category: 'security' },
    { name: 'Family / House Parties', company: 3500, catered: 3000, category: 'celebration' },
    { name: 'Dancers', company: 4000, catered: 4000, category: 'entertainment' },
    { name: 'Saxophonist', company: 30000, catered: 30000, category: 'music' }
];

// Gallery Data (placeholder images - will be replaced with actual images)
const galleryData = [
    {
        src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Elegant Wedding Setup',
        category: 'weddings'
    },
    {
        src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Corporate Event',
        category: 'corporate'
    },
    {
        src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Birthday Celebration',
        category: 'celebrations'
    },
    {
        src: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Professional Hostesses',
        category: 'hosting'
    },
    {
        src: 'https://images.unsplash.com/photo-1556125574-d7f27ec36a06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Event Setup',
        category: 'setup'
    },
    {
        src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Catering Service',
        category: 'catering'
    }
];

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const loadingOverlay = document.getElementById('loadingOverlay');

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    console.log('Emerald Pearland Events - Initializing...');
    
    // Show loading
    showLoading();
    
    // Initialize components
    setTimeout(() => {
        initializeNavigation();
        initializeServicesTable();
        initializeGallery();
        initializeScrollAnimations();
        initializeContactForm();
        initializeSmoothScrolling();
        initializeFloatingWhatsApp();
        
        // Hide loading
        hideLoading();
        
        console.log('Emerald Pearland Events - Initialized successfully!');
    }, 1000);
}

// Loading Functions
function showLoading() {
    if (loadingOverlay) {
        loadingOverlay.classList.add('active');
    }
}

function hideLoading() {
    if (loadingOverlay) {
        loadingOverlay.classList.remove('active');
        setTimeout(() => {
            loadingOverlay.style.display = 'none';
            // Re-initialize services table after loading
            initializeServicesTable();
        }, 300);
    }
}

// Navigation
function initializeNavigation() {
    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu when clicking on links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Active section highlighting
    initializeActiveSection();
}

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
    const expanded = hamburger.classList.contains('active');
    hamburger.setAttribute('aria-expanded', String(expanded));
    navMenu.setAttribute('aria-hidden', String(!expanded));
    
    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    spans.forEach((span, index) => {
        span.style.transform = hamburger.classList.contains('active') 
            ? `rotate(${index === 0 ? '45deg' : index === 2 ? '-45deg' : '0'}) translateY(${index === 1 ? '0' : index === 0 ? '6px' : '-6px'})`
            : 'none';
    });
}

function closeMobileMenu() {
    navMenu.classList.remove('active');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    navMenu.setAttribute('aria-hidden', 'true');
    
    // Reset hamburger
    const spans = hamburger.querySelectorAll('span');
    spans.forEach(span => {
        span.style.transform = 'none';
    });
}

function initializeActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveSection() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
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
    
    window.addEventListener('scroll', updateActiveSection);
    updateActiveSection();
}

// Services Table
function initializeServicesTable() {
    console.log('Initializing services table...');
    const tableBody = document.getElementById('servicesTableBody');
    const eventTypeSelect = document.getElementById('eventType');
    
    if (!tableBody) {
        console.error('Services table body not found');
        return;
    }
    if (!eventTypeSelect) {
        console.error('Event type select not found');
        return;
    }
    
    console.log('Found table elements, populating data...');
    
    // Populate services table
    window.EmeraldEvents.servicesData.forEach((service, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <span class="service-name">${service.name}</span>
            </td>
            <td>
                <span class="price">KES ${service.company.toLocaleString()}</span>
            </td>
            <td>
                <span class="price">KES ${service.catered.toLocaleString()}</span>
            </td>
            <td>
                <button class="book-btn" onclick="openBookingModal('${service.name}', ${service.company}, ${service.catered})">
                    <i class="fas fa-calendar-plus"></i> Book Now
                </button>
            </td>
        `;
        
        // Add stagger animation
        row.classList.add('fade-in-up', `stagger-${(index % 6) + 1}`);
        tableBody.appendChild(row);
        
        // Add to event type select
        const option = document.createElement('option');
        option.value = service.name;
        option.textContent = service.name;
        eventTypeSelect.appendChild(option);
    });
}

// Gallery
function initializeGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;
    
    galleryData.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = `gallery-item fade-in-up stagger-${(index % 6) + 1}`;
        galleryItem.innerHTML = `
            <img src="${item.src}" alt="${item.alt}" loading="lazy">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus gallery-icon"></i>
            </div>
        `;
        
        galleryItem.addEventListener('click', () => openLightbox(index));
        galleryGrid.appendChild(galleryItem);
    });
}

// Smooth Scrolling
function initializeSmoothScrolling() {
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
}

// Scroll Animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .scale-in').forEach(el => {
        observer.observe(el);
    });
}

// Contact Form
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', handleContactForm);
    
    // Floating label animation
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', handleInputFocus);
        input.addEventListener('blur', handleInputBlur);
    });
}

function handleInputFocus(e) {
    const label = e.target.nextElementSibling;
    if (label && label.tagName === 'LABEL') {
        label.style.color = 'var(--primary-gold)';
        label.style.transform = 'translateY(-25px) scale(0.8)';
    }
}

function handleInputBlur(e) {
    const label = e.target.nextElementSibling;
    if (label && label.tagName === 'LABEL') {
        if (!e.target.value) {
            label.style.transform = 'translateY(0) scale(1)';
            label.style.color = 'var(--medium-gray)';
        }
    }
}

function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    // Create WhatsApp message
    const message = `*New Contact Form Submission*%0A%0A*Name:* ${data.name}%0A*Email:* ${data.email}%0A*Message:* ${data.message}`;
    
    // Open WhatsApp
    openWhatsApp(message);
    
    // Show success message
    showNotification('Message sent! We will get back to you soon.', 'success');
    
    // Reset form
    e.target.reset();
}

// Floating WhatsApp
function initializeFloatingWhatsApp() {
    const whatsappFloat = document.getElementById('whatsappFloat');
    if (!whatsappFloat) return;
    
    whatsappFloat.addEventListener('click', () => {
        const message = `Hello Emerald Pearland Events! I'm interested in your services.`;
        openWhatsApp(message);
    });
}

// Accessible modal helpers
const bookingModalOverlay = document.getElementById('bookingModalOverlay');
const bookingModal = document.getElementById('bookingModal');

function openBookingModal(serviceName, companyPrice, cateredPrice) {
    // Prefill form fields if present
    const eventType = document.getElementById('eventType');
    if (eventType) {
        // try to set selection; if option missing, add it
        let opt = Array.from(eventType.options).find(o => o.value === serviceName);
        if (!opt) {
            opt = document.createElement('option'); opt.value = serviceName; opt.textContent = serviceName; eventType.appendChild(opt);
        }
        eventType.value = serviceName;
    }

    if (bookingModalOverlay) {
        bookingModalOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        bookingModalOverlay.setAttribute('aria-hidden', 'false');
        bookingModal.setAttribute('aria-modal', 'true');
        bookingModal.focus && bookingModal.focus();
    }
}

function closeBookingModal() {
    if (bookingModalOverlay) {
        bookingModalOverlay.style.display = 'none';
        document.body.style.overflow = '';
        bookingModalOverlay.setAttribute('aria-hidden', 'true');
        bookingModal.removeAttribute('aria-modal');
    }
}

// Wire modal close buttons
document.addEventListener('click', (e) => {
    if (e.target.matches('#modalClose') || e.target.closest('#modalClose') || e.target.matches('#modalCancel')) {
        closeBookingModal();
    }
});

// Close on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeBookingModal();
        // close lightbox if open
        const lightboxOverlay = document.getElementById('lightboxOverlay');
        if (lightboxOverlay && lightboxOverlay.style.display === 'flex') {
            lightboxOverlay.style.display = 'none';
        }
    }
});

// Utility Functions
function openWhatsApp(message) {
    const phoneNumber = '254722446937'; // Kenya format
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-KE', {
        style: 'currency',
        currency: 'KES',
        minimumFractionDigits: 0
    }).format(amount);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 350px;
        font-family: var(--font-secondary);
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 5px;
        margin-left: auto;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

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

// Performance monitoring
function initializePerformanceMonitoring() {
    // Monitor page load performance
    window.addEventListener('load', () => {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        
        // Log to analytics if needed
        if (window.gtag) {
            gtag('event', 'timing_complete', {
                name: 'load',
                value: Math.round(perfData.loadEventEnd - perfData.loadEventStart)
            });
        }
    });
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
    // Log to error tracking service if needed
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
    // Log to error tracking service if needed
});

// Export functions for use in other scripts
window.EmeraldEvents = {
    openWhatsApp,
    showNotification,
    formatCurrency,
    servicesData,
    galleryData
};