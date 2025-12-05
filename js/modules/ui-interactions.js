// UI interactions module
export function initComponents() {
    // Add scroll event listener for header effects
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.main-header');
        if(window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
            header.style.padding = '0.5rem 0';
        } else {
            header.style.backgroundColor = '';
            header.style.backdropFilter = '';
            header.style.padding = '';
        }
    });
    
    // Add animation to elements when they come into view
    animateOnScroll();
    
    // Add hover effects to cards
    addCardHoverEffects();
}

// Animate elements when they come into view
export function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    // Observe elements with 'animate-on-scroll' class
    document.querySelectorAll('.service-card, .problem-card, .interest-card, .stat-card').forEach(el => {
        observer.observe(el);
    });
}

// Add hover effects to cards
export function addCardHoverEffects() {
    const cards = document.querySelectorAll('.service-card, .problem-card, .interest-card, .stat-card, .plan-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Utility function to check if element is in viewport
export function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}