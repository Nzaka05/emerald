/* ====================
   EMERALD PEARLAND EVENTS - BOOKING SYSTEM
   Interactive booking modal with WhatsApp integration
   ==================== */

// Booking Modal Elements
let bookingModal = null;
let modalOverlay = null;
let bookingForm = null;
let currentService = null;

// Initialize Booking System
document.addEventListener('DOMContentLoaded', function() {
    initializeBookingSystem();
});

function initializeBookingSystem() {
    // Get modal elements
    bookingModal = document.getElementById('bookingModal');
    modalOverlay = document.getElementById('bookingModalOverlay');
    bookingForm = document.getElementById('bookingForm');
    
    if (!bookingModal || !modalOverlay || !bookingForm) {
        console.warn('Booking system elements not found');
        return;
    }
    
    // Setup event listeners
    setupBookingEventListeners();
    setupFormValidation();
    setupPriceCalculation();
    
    console.log('Booking system initialized');
}

function setupBookingEventListeners() {
    // Modal close handlers
    const modalClose = document.getElementById('modalClose');
    const modalCancel = document.getElementById('modalCancel');
    
    if (modalClose) {
        modalClose.addEventListener('click', closeBookingModal);
    }
    
    if (modalCancel) {
        modalCancel.addEventListener('click', closeBookingModal);
    }
    
    // Close on overlay click
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeBookingModal();
        }
    });
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeBookingModal();
        }
    });
    
    // Form submission
    bookingForm.addEventListener('submit', handleBookingSubmission);
    
    // Main booking buttons
    const heroBookBtn = document.getElementById('heroBookBtn');
    const mainBookBtns = document.querySelectorAll('.btn-book-main');
    
    if (heroBookBtn) {
        heroBookBtn.addEventListener('click', () => openBookingModal());
    }
    
    mainBookBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openBookingModal();
        });
    });
}

function setupFormValidation() {
    const formInputs = bookingForm.querySelectorAll('input, select, textarea');
    
    formInputs.forEach(input => {
        // Real-time validation
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
        
        // Floating label animation
        if (input.type !== 'date' && input.type !== 'time' && input.tagName !== 'SELECT') {
            input.addEventListener('focus', handleInputFocus);
            input.addEventListener('blur', handleInputBlur);
        }
    });
}

function setupPriceCalculation() {
    const eventTypeSelect = document.getElementById('eventType');
    const uniformTypeSelect = document.getElementById('uniformType');
    const priceDisplay = document.getElementById('priceDisplay');
    const priceAmount = document.getElementById('priceAmount');
    
    function updatePrice() {
        const selectedService = eventTypeSelect.value;
        const uniformType = uniformTypeSelect.value;
        
        if (selectedService && uniformType) {
            const service = window.EmeraldEvents.servicesData.find(s => s.name === selectedService);
            if (service) {
                const price = uniformType === 'company' ? service.company : service.catered;
                priceAmount.textContent = `KES ${price.toLocaleString()}`;
                priceDisplay.style.display = 'block';
                
                // Animate price display
                priceDisplay.classList.add('fade-in-up');
            }
        } else {
            priceDisplay.style.display = 'none';
        }
    }
    
    eventTypeSelect.addEventListener('change', updatePrice);
    uniformTypeSelect.addEventListener('change', updatePrice);
}

function openBookingModal(serviceName = null, companyPrice = null, cateredPrice = null) {
    // Set current service if provided
    if (serviceName) {
        currentService = {
            name: serviceName,
            company: companyPrice,
            catered: cateredPrice
        };
        
        // Pre-fill the form
        const eventTypeSelect = document.getElementById('eventType');
        const modalTitle = document.getElementById('modalTitle');
        
        if (eventTypeSelect) {
            eventTypeSelect.value = serviceName;
            // Trigger change event to update price
            eventTypeSelect.dispatchEvent(new Event('change'));
        }
        
        if (modalTitle) {
            modalTitle.textContent = `Book ${serviceName}`;
        }
    } else {
        const modalTitle = document.getElementById('modalTitle');
        if (modalTitle) {
            modalTitle.textContent = 'Book Your Event';
        }
    }
    
    // Show modal with animation
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Focus on first input
    setTimeout(() => {
        const firstInput = bookingForm.querySelector('input[type="text"]');
        if (firstInput) {
            firstInput.focus();
        }
    }, 300);
    
    // Track event
    if (window.gtag) {
        gtag('event', 'booking_modal_opened', {
            service_name: serviceName || 'general'
        });
    }
}

function closeBookingModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    
    // Reset form after animation
    setTimeout(() => {
        resetBookingForm();
    }, 300);
}

function resetBookingForm() {
    bookingForm.reset();
    currentService = null;
    
    // Reset price display
    const priceDisplay = document.getElementById('priceDisplay');
    if (priceDisplay) {
        priceDisplay.style.display = 'none';
    }
    
    // Clear all errors
    clearAllErrors();
    
    // Reset modal title
    const modalTitle = document.getElementById('modalTitle');
    if (modalTitle) {
        modalTitle.textContent = 'Book Your Event';
    }
}

function handleBookingSubmission(e) {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
        showNotification('Please fill in all required fields correctly.', 'error');
        return;
    }
    
    // Get form data
    const formData = new FormData(bookingForm);
    const bookingData = Object.fromEntries(formData);
    
    // Calculate price
    const service = window.EmeraldEvents.servicesData.find(s => s.name === bookingData.eventType);
    const price = service ? (bookingData.uniformType === 'company' ? service.company : service.catered) : 0;
    
    // Create WhatsApp message
    const whatsappMessage = createWhatsAppMessage(bookingData, price);
    
    // Show loading
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    // Simulate sending delay for better UX
    setTimeout(() => {
        // Open WhatsApp
        window.EmeraldEvents.openWhatsApp(whatsappMessage);
        
        // Show success message
        showNotification('Booking request sent successfully! We will contact you shortly.', 'success');
        
        // Close modal
        closeBookingModal();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Track conversion
        if (window.gtag) {
            gtag('event', 'booking_submitted', {
                service_name: bookingData.eventType,
                uniform_type: bookingData.uniformType,
                estimated_price: price
            });
        }
    }, 1500);
}

function createWhatsAppMessage(data, price) {
    // Emoji map for common services
    const emojiMap = {
        'airport': '✈️',
        'birthday': '🎂',
        'brand': '🏷️',
        'ambassador': '🤝',
        'club': '🎶',
        'hostess': '🎤',
        'cover': '📸',
        'launch': '🚀',
        'protocol': '🎩',
        'registry': '📜',
        'vixen': '🎭',
        'wedding': '💍',
        'uthoni': '💍',
        'burial': '🕊️',
        'corporate': '🏢',
        'waiter': '🍽️',
        'waitress': '🍽️',
        'chauffeur': '🚗',
        'bouncer': '🛡️',
        'family': '🏠',
        'party': '🎉',
        'dancer': '💃',
        'saxophonist': '🎷',
        'dancers': '💃'
    };

    function getServiceEmoji(name) {
        if (!name) return '🎉';
        const key = name.toLowerCase();
        for (const k in emojiMap) {
            if (key.includes(k)) return emojiMap[k];
        }
        return '🎉';
    }

    const svcEmoji = getServiceEmoji(data.eventType || '');

    // Build plain-text message with real newlines. Encoding will happen once when opening WhatsApp.
    let message = `*🌟 NEW BOOKING REQUEST - EMERALD PEARLAND EVENTS 🌟*\n\n`;
    message += `*Client Details:*\n`;
    message += `👤 Name: ${data.name}\n`;
    message += `📞 Phone: ${data.phone}\n\n`;

    message += `*Event Details:*\n`;
    message += `${svcEmoji} Service: ${data.eventType}\n`;
    message += `${data.uniformType === 'company' ? '👔 Uniform: Company Uniform' : '🍽️ Uniform: Catered Uniform'}\n`;
    message += `📅 Date: ${formatDate(data.date)}\n`;
    message += `⏰ Time: ${data.time}\n`;
    message += `📍 Venue: ${data.venue}\n`;

    if (data.guests) {
        message += `👥 Guests: ${data.guests}\n`;
    }

    message += `💰 Budget: ${data.budget}\n`;
    message += `💵 Estimated Price: KES ${price.toLocaleString()}\n\n`;

    if (data.notes) {
        message += `📝 Additional Notes:\n${data.notes}\n\n`;
    }

    message += `*Status:* New Request\n`;
    message += `*Submitted:* ${new Date().toLocaleString()}\n\n`;
    message += `_This booking request was submitted through our website._`;

    return message;
}

function validateForm() {
    const requiredFields = bookingForm.querySelectorAll('[required]');
    let isValid = true;
    
    clearAllErrors();
    
    requiredFields.forEach(field => {
        if (!validateField({ target: field })) {
            isValid = false;
        }
    });
    
    // Additional validations
    const phone = document.getElementById('clientPhone').value;
    if (phone && !isValidPhone(phone)) {
        showFieldError('clientPhone', 'Please enter a valid phone number');
        isValid = false;
    }
    
    const eventDate = document.getElementById('eventDate').value;
    if (eventDate && new Date(eventDate) <= new Date()) {
        showFieldError('eventDate', 'Event date must be in the future');
        isValid = false;
    }
    
    return isValid;
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    
    // Clear previous error
    clearFieldError(field.id);
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        showFieldError(field.id, 'This field is required');
        return false;
    }
    
    // Specific field validations
    switch (field.type) {
        case 'email':
            if (value && !isValidEmail(value)) {
                showFieldError(field.id, 'Please enter a valid email address');
                return false;
            }
            break;
            
        case 'tel':
            if (value && !isValidPhone(value)) {
                showFieldError(field.id, 'Please enter a valid phone number');
                return false;
            }
            break;
            
        case 'date':
            if (value && new Date(value) <= new Date()) {
                showFieldError(field.id, 'Date must be in the future');
                return false;
            }
            break;
    }
    
    return true;
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    
    // Add error class to field
    field.classList.add('error');
    
    // Create or update error message
    let errorElement = field.parentNode.querySelector('.error-message');
    if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        field.parentNode.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    errorElement.style.cssText = `
        color: #f44336;
        font-size: 0.8rem;
        margin-top: 5px;
        animation: fadeIn 0.3s ease;
    `;
}

function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    
    field.classList.remove('error');
    
    const errorElement = field.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
}

function clearAllErrors() {
    const errorFields = bookingForm.querySelectorAll('.error');
    const errorMessages = bookingForm.querySelectorAll('.error-message');
    
    errorFields.forEach(field => field.classList.remove('error'));
    errorMessages.forEach(message => message.remove());
}

function handleInputFocus(e) {
    const label = e.target.nextElementSibling;
    if (label && label.tagName === 'LABEL') {
        label.style.color = 'var(--primary-gold)';
        label.style.transform = 'translateY(-25px) scale(0.8)';
        label.style.backgroundColor = 'var(--pure-white)';
        label.style.padding = '0 5px';
    }
}

function handleInputBlur(e) {
    const label = e.target.nextElementSibling;
    if (label && label.tagName === 'LABEL') {
        if (!e.target.value) {
            label.style.transform = 'translateY(0) scale(1)';
            label.style.color = 'var(--medium-gray)';
            label.style.backgroundColor = 'transparent';
            label.style.padding = '0';
        }
    }
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    // Accept various phone formats for Kenya
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function showNotification(message, type = 'info') {
    // Use the notification function from main.js
    if (window.EmeraldEvents && window.EmeraldEvents.showNotification) {
        window.EmeraldEvents.showNotification(message, type);
    } else {
        alert(message); // Fallback
    }
}

// Auto-save form data to localStorage (optional)
function enableFormAutoSave() {
    const formInputs = bookingForm.querySelectorAll('input, select, textarea');
    
    formInputs.forEach(input => {
        // Load saved data
        const savedValue = localStorage.getItem(`booking_${input.id}`);
        if (savedValue && input.type !== 'date' && input.type !== 'time') {
            input.value = savedValue;
        }
        
        // Save on input
        input.addEventListener('input', () => {
            if (input.value) {
                localStorage.setItem(`booking_${input.id}`, input.value);
            } else {
                localStorage.removeItem(`booking_${input.id}`);
            }
        });
    });
}

// Clear saved form data
function clearFormAutoSave() {
    const formInputs = bookingForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
        localStorage.removeItem(`booking_${input.id}`);
    });
}

// Make functions globally available for inline onclick handlers
window.openBookingModal = openBookingModal;
window.closeBookingModal = closeBookingModal;

// Initialize auto-save when form is ready
document.addEventListener('DOMContentLoaded', () => {
    if (bookingForm) {
        enableFormAutoSave();
    }
});

// Clear auto-save data when form is successfully submitted
document.addEventListener('bookingSubmitted', () => {
    clearFormAutoSave();
});

console.log('Booking system loaded successfully');