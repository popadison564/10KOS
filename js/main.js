// Main JavaScript file for the personal website
import { setupSmoothScrolling, handleInitialHash } from './modules/smooth-scrolling.js';
import { initComponents, addCardHoverEffects, animateOnScroll } from './modules/ui-interactions.js';

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    setupSmoothScrolling();
    
    // Initialize other components
    initComponents();
    
    // Handle initial hash in URL if present
    handleInitialHash();
});