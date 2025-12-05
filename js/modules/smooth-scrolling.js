// Smooth scrolling module
export function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#' || !targetId) return;
            
            const targetSection = document.querySelector(targetId);
            if(targetSection) {
                // Get the header height for offset
                const header = document.querySelector('.main-header');
                const headerHeight = header ? header.offsetHeight : 0;
                
                // Scroll to the element with an offset for the header
                window.scrollTo({
                    top: targetSection.offsetTop - headerHeight - 20,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Handle initial hash in URL after page load
export function handleInitialHash() {
    const hash = window.location.hash;
    if(hash) {
        // Small timeout to ensure page is fully loaded
        setTimeout(() => {
            const targetSection = document.querySelector(hash);
            if(targetSection) {
                const header = document.querySelector('.main-header');
                const headerHeight = header ? header.offsetHeight : 0;
                
                window.scrollTo({
                    top: targetSection.offsetTop - headerHeight - 20,
                    behavior: 'smooth'
                });
            }
        }, 100);
    }
}