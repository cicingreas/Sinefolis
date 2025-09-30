/**
 * Sinéfolis Cinema Website - Main JavaScript
 * Created for HCI Semester 4 Final Project
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initMobileMenu();
    initMovieSlider();
    initNewsletterForm();
    initScrollEffects();
    initHeaderScroll();
});

/**
 * Mobile Menu Toggle
 * Handles the responsive mobile menu
 */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav ul li a');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            // Toggle the menu
            this.classList.toggle('active');
            mainNav.classList.toggle('active');
            
            // Animate the hamburger icon
            const bars = this.querySelectorAll('.bar');
            if (this.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    }

    // Close menu when clicking on a nav link (mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                mainNav.classList.remove('active');
                if (mobileMenuBtn) {
                    mobileMenuBtn.classList.remove('active');
                    const bars = mobileMenuBtn.querySelectorAll('.bar');
                    bars[0].style.transform = 'none';
                    bars[1].style.opacity = '1';
                    bars[2].style.transform = 'none';
                }
            }
        });
    });
}

/**
 * Movie Slider
 * Handles the featured movies slider
 */
function initMovieSlider() {
    const movieSlider = document.getElementById('movieSlider');
    const prevBtn = document.getElementById('prevMovie');
    const nextBtn = document.getElementById('nextMovie');
    
    if (!movieSlider || !prevBtn || !nextBtn) return;
    
    const movieCards = movieSlider.querySelectorAll('.movie-card');
    let currentIndex = 0;
    let cardWidth = 0;
    let cardsToShow = 0;
    
    // Function to calculate dimensions based on screen size
    function calculateDimensions() {
        cardWidth = movieCards[0].offsetWidth + 20; // adding the gap
        
        // Determine how many cards to show based on window width
        if (window.innerWidth >= 1024) {
            cardsToShow = 3;
        } else if (window.innerWidth >= 768) {
            cardsToShow = 2;
        } else {
            cardsToShow = 1;
        }
    }
    
    calculateDimensions();
    window.addEventListener('resize', calculateDimensions);
    
    // Function to move the slider
    function moveSlider(direction) {
        if (direction === 'next') {
            currentIndex = Math.min(currentIndex + 1, movieCards.length - cardsToShow);
        } else {
            currentIndex = Math.max(currentIndex - 1, 0);
        }
        
        movieSlider.scrollLeft = currentIndex * cardWidth;
        updateButtons();
    }
    
    // Function to update button states
    function updateButtons() {
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= movieCards.length - cardsToShow;
        
        prevBtn.style.opacity = prevBtn.disabled ? '0.5' : '1';
        nextBtn.style.opacity = nextBtn.disabled ? '0.5' : '1';
    }
    
    // Initialize button states
    updateButtons();
    
    // Add event listeners for buttons
    prevBtn.addEventListener('click', () => moveSlider('prev'));
    nextBtn.addEventListener('click', () => moveSlider('next'));
    
    // Add touch swipe functionality for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    movieSlider.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    movieSlider.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        if (touchStartX - touchEndX > swipeThreshold) {
            moveSlider('next');
        } else if (touchEndX - touchStartX > swipeThreshold) {
            moveSlider('prev');
        }
    }
}

/**
 * Newsletter Form
 * Handles the newsletter form validation and submission
 */
function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterEmail = document.getElementById('newsletterEmail');
    const newsletterMessage = document.getElementById('newsletterMessage');
    
    if (!newsletterForm || !newsletterEmail || !newsletterMessage) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple email validation
        const email = newsletterEmail.value.trim();
        if (email === '') {
            showMessage('Please enter your email address', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission (in a real project, this would send data to a server)
        showMessage('Thank you for subscribing!', 'success');
        newsletterForm.reset();
    });
    
    function isValidEmail(email) {
        // Basic email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
    }
    
    function showMessage(message, type) {
        newsletterMessage.textContent = message;
        newsletterMessage.className = 'newsletter-message ' + type;
        
        // Clear message after 3 seconds
        setTimeout(() => {
            newsletterMessage.textContent = '';
            newsletterMessage.className = 'newsletter-message';
        }, 3000);
    }
}

/**
 * Scroll Effects
 * Adds animation effects when scrolling
 */
function initScrollEffects() {
    const elementsToAnimate = document.querySelectorAll('.info-card, .feature, .movie-card');
    
    function checkScroll() {
        elementsToAnimate.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight * 0.8) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Initialize styles
    elementsToAnimate.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Check elements on load
    checkScroll();
    
    // Check elements on scroll
    window.addEventListener('scroll', checkScroll);
}

/**
 * Header Scroll
 * Changes header style on scroll
 */
function initHeaderScroll() {
    const header = document.querySelector('.main-header');
    if (!header) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(20, 20, 20, 0.95)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.backgroundColor = 'var(--dark-color)';
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
}

/**
 * Custom Modal
 * Creates a reusable modal component
 */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Fade in animation
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    modal.style.opacity = '0';
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Close modal when clicking outside the modal content
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        closeModal(e.target.id);
    }
});

// Close modal on escape key press
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const openModals = document.querySelectorAll('.modal[style*="display: flex"]');
        openModals.forEach(modal => {
            closeModal(modal.id);
        });
    }
});

/**
 * Current Year
 * Automatically updates the year in the footer copyright
 */
document.addEventListener('DOMContentLoaded', function() {
    const yearElements = document.querySelectorAll('.current-year');
    const currentYear = new Date().getFullYear();
    
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
});