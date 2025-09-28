/* ====================
   EMERALD PEARLAND EVENTS - GALLERY & LIGHTBOX
   Interactive image gallery with smooth lightbox
   ==================== */

// Gallery state
let currentImageIndex = 0;
let galleryImages = [];
let lightboxOverlay = null;
let lightboxImage = null;
let lightboxCaption = null;

// Initialize Gallery System
document.addEventListener('DOMContentLoaded', function() {
    initializeGallerySystem();
});

function initializeGallerySystem() {
    // Get lightbox elements
    lightboxOverlay = document.getElementById('lightboxOverlay');
    lightboxImage = document.getElementById('lightboxImage');
    lightboxCaption = document.getElementById('lightboxCaption');
    
    if (!lightboxOverlay || !lightboxImage || !lightboxCaption) {
        console.warn('Gallery lightbox elements not found');
        return;
    }
    
    // Setup gallery images array
    setupGalleryData();
    
    // Setup event listeners
    setupLightboxEventListeners();
    
    // Setup keyboard navigation
    setupKeyboardNavigation();
    
    // Setup touch/swipe navigation
    setupTouchNavigation();
    
    console.log('Gallery system initialized');
}

function setupGalleryData() {
    // Get all gallery images from the DOM
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryImages = Array.from(galleryItems).map((item, index) => {
        const img = item.querySelector('img');
        return {
            src: img.src,
            alt: img.alt,
            index: index
        };
    });

    // Attach click handlers to open lightbox
    galleryItems.forEach((item, index) => {
        item.removeEventListener('click', item._galleryClickHandler);
        const handler = () => openLightbox(index);
        item._galleryClickHandler = handler;
        item.addEventListener('click', handler);
    });
}

function setupLightboxEventListeners() {
    // Close button
    const lightboxClose = document.getElementById('lightboxClose');
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    // Navigation buttons
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', showPreviousImage);
    }
    
    if (lightboxNext) {
        lightboxNext.addEventListener('click', showNextImage);
    }
    
    // Close on overlay click
    lightboxOverlay.addEventListener('click', (e) => {
        if (e.target === lightboxOverlay) {
            closeLightbox();
        }
    });
    
    // Prevent image click from closing
    lightboxImage.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        if (!lightboxOverlay.classList.contains('active')) return;
        
        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                showPreviousImage();
                break;
            case 'ArrowRight':
                e.preventDefault();
                showNextImage();
                break;
        }
    });
}

function setupTouchNavigation() {
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    
    lightboxOverlay.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });
    
    lightboxOverlay.addEventListener('touchend', (e) => {
        if (!lightboxOverlay.classList.contains('active')) return;
        
        endX = e.changedTouches[0].clientX;
        endY = e.changedTouches[0].clientY;
        
        const deltaX = endX - startX;
        const deltaY = endY - startY;
        const minSwipeDistance = 50;
        
        // Horizontal swipe
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
            if (deltaX > 0) {
                showPreviousImage();
            } else {
                showNextImage();
            }
        }
        // Vertical swipe down to close
        else if (deltaY > minSwipeDistance && Math.abs(deltaX) < minSwipeDistance) {
            closeLightbox();
        }
    }, { passive: true });
}

function openLightbox(imageIndex) {
    if (!galleryImages.length || imageIndex < 0 || imageIndex >= galleryImages.length) {
        console.warn('Invalid image index:', imageIndex);
        return;
    }
    
    currentImageIndex = imageIndex;
    
    // Set image
    const image = galleryImages[currentImageIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = image.alt;
    
    // Show lightbox
    lightboxOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Preload adjacent images
    preloadAdjacentImages();
    
    // Update navigation buttons
    updateNavigationButtons();
    
    // Track event
    if (window.gtag) {
        gtag('event', 'gallery_image_viewed', {
            image_index: imageIndex,
            image_alt: image.alt
        });
    }
}

function closeLightbox() {
    lightboxOverlay.classList.remove('active');
    document.body.style.overflow = '';
    
    // Clear image after animation
    setTimeout(() => {
        lightboxImage.src = '';
        lightboxImage.alt = '';
        lightboxCaption.textContent = '';
    }, 300);
}

function showPreviousImage() {
    if (galleryImages.length <= 1) return;
    
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxImage();
}

function showNextImage() {
    if (galleryImages.length <= 1) return;
    
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateLightboxImage();
}

function updateLightboxImage() {
    const image = galleryImages[currentImageIndex];
    
    // Fade out
    lightboxImage.style.opacity = '0';
    
    setTimeout(() => {
        // Update image
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = image.alt;
        
        // Fade in
        lightboxImage.style.opacity = '1';
        
        // Preload adjacent images
        preloadAdjacentImages();
        
        // Update navigation buttons
        updateNavigationButtons();
    }, 150);
}

function preloadAdjacentImages() {
    const prevIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    const nextIndex = (currentImageIndex + 1) % galleryImages.length;
    
    // Preload previous image
    if (prevIndex !== currentImageIndex) {
        const prevImg = new Image();
        prevImg.src = galleryImages[prevIndex].src;
    }
    
    // Preload next image
    if (nextIndex !== currentImageIndex) {
        const nextImg = new Image();
        nextImg.src = galleryImages[nextIndex].src;
    }
}

function updateNavigationButtons() {
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');
    
    if (galleryImages.length <= 1) {
        if (prevBtn) prevBtn.style.display = 'none';
        if (nextBtn) nextBtn.style.display = 'none';
    } else {
        if (prevBtn) prevBtn.style.display = 'block';
        if (nextBtn) nextBtn.style.display = 'block';
    }
}

// Gallery filter functionality (if needed)
function initializeGalleryFilters() {
    const filterButtons = document.querySelectorAll('.gallery-filter');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (!filterButtons.length) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                const categories = item.dataset.categories?.split(',') || [];
                
                if (filter === 'all' || categories.includes(filter)) {
                    item.style.display = 'block';
                    item.classList.add('fade-in');
                } else {
                    item.style.display = 'none';
                    item.classList.remove('fade-in');
                }
            });
            
            // Update gallery data
            setupGalleryData();
        });
    });
}

// Lazy loading for gallery images
function initializeLazyLoading() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    img.classList.add('fade-in');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback for older browsers
        lazyImages.forEach(img => {
            img.src = img.dataset.src || img.src;
            img.classList.add('fade-in');
        });
    }
}

// Gallery slideshow functionality
function initializeGallerySlideshow() {
    let slideshowInterval = null;
    let isPlaying = false;
    
    function startSlideshow() {
        if (isPlaying || !lightboxOverlay.classList.contains('active')) return;
        
        isPlaying = true;
        slideshowInterval = setInterval(() => {
            showNextImage();
        }, 3000);
        
        // Update play/pause button if exists
        const playBtn = document.getElementById('lightboxPlay');
        if (playBtn) {
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
            playBtn.title = 'Pause slideshow';
        }
    }
    
    function stopSlideshow() {
        if (!isPlaying) return;
        
        isPlaying = false;
        clearInterval(slideshowInterval);
        slideshowInterval = null;
        
        // Update play/pause button if exists
        const playBtn = document.getElementById('lightboxPlay');
        if (playBtn) {
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
            playBtn.title = 'Start slideshow';
        }
    }
    
    function toggleSlideshow() {
        if (isPlaying) {
            stopSlideshow();
        } else {
            startSlideshow();
        }
    }
    
    // Setup play/pause button
    const playBtn = document.getElementById('lightboxPlay');
    if (playBtn) {
        playBtn.addEventListener('click', toggleSlideshow);
    }
    
    // Stop slideshow when lightbox closes
    lightboxOverlay.addEventListener('transitionend', () => {
        if (!lightboxOverlay.classList.contains('active')) {
            stopSlideshow();
        }
    });
    
    // Expose functions
    window.gallerySlideshow = {
        start: startSlideshow,
        stop: stopSlideshow,
        toggle: toggleSlideshow,
        isPlaying: () => isPlaying
    };
}

// Image zoom functionality within lightbox
function initializeImageZoom() {
    let isZoomed = false;
    let zoomLevel = 1;
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let translateX = 0;
    let translateY = 0;
    
    lightboxImage.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleZoom();
    });
    
    function toggleZoom() {
        if (!isZoomed) {
            zoomLevel = 2;
            isZoomed = true;
            lightboxImage.style.cursor = 'grab';
        } else {
            zoomLevel = 1;
            isZoomed = false;
            translateX = 0;
            translateY = 0;
            lightboxImage.style.cursor = 'zoom-in';
        }
        
        updateImageTransform();
    }
    
    function updateImageTransform() {
        lightboxImage.style.transform = `scale(${zoomLevel}) translate(${translateX}px, ${translateY}px)`;
        lightboxImage.style.transition = isDragging ? 'none' : 'transform 0.3s ease';
    }
    
    // Mouse dragging for zoomed image
    lightboxImage.addEventListener('mousedown', (e) => {
        if (!isZoomed) return;
        
        isDragging = true;
        startX = e.clientX - translateX;
        startY = e.clientY - translateY;
        lightboxImage.style.cursor = 'grabbing';
        e.preventDefault();
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        translateX = e.clientX - startX;
        translateY = e.clientY - startY;
        updateImageTransform();
    });
    
    document.addEventListener('mouseup', () => {
        if (!isDragging) return;
        
        isDragging = false;
        lightboxImage.style.cursor = isZoomed ? 'grab' : 'zoom-in';
    });
    
    // Reset zoom when changing images
    const originalUpdateLightboxImage = updateLightboxImage;
    updateLightboxImage = function() {
        isZoomed = false;
        zoomLevel = 1;
        translateX = 0;
        translateY = 0;
        lightboxImage.style.cursor = 'zoom-in';
        originalUpdateLightboxImage.call(this);
    };
}

// Full screen API support
function initializeFullscreen() {
    const fullscreenBtn = document.getElementById('lightboxFullscreen');
    if (!fullscreenBtn) return;
    
    fullscreenBtn.addEventListener('click', toggleFullscreen);
    
    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            lightboxOverlay.requestFullscreen().catch(err => {
                console.warn('Error attempting to enable fullscreen:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }
    
    // Update fullscreen button icon
    document.addEventListener('fullscreenchange', () => {
        const icon = fullscreenBtn.querySelector('i');
        if (document.fullscreenElement) {
            icon.className = 'fas fa-compress';
            fullscreenBtn.title = 'Exit fullscreen';
        } else {
            icon.className = 'fas fa-expand';
            fullscreenBtn.title = 'Enter fullscreen';
        }
    });
}

// Initialize all gallery features
function initializeAllGalleryFeatures() {
    initializeGalleryFilters();
    initializeLazyLoading();
    initializeGallerySlideshow();
    initializeImageZoom();
    initializeFullscreen();
}

// Make functions globally available
window.openLightbox = openLightbox;
window.closeLightbox = closeLightbox;
window.showPreviousImage = showPreviousImage;
window.showNextImage = showNextImage;

// Initialize additional features when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initializeAllGalleryFeatures, 500);
});

console.log('Gallery system loaded successfully');