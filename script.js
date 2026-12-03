document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navtoggle');
    const navLinks = document.getElementById('navLinks');

    if (!navToggle || !navLinks) return;

    // Helper functions to open/close menu and keep ARIA attributes in sync
    const openMenu = () => {
        navLinks.classList.add('show-menu');
        navToggle.classList.add('active');
        navToggle.setAttribute('aria-expanded', 'true');
    };

    const closeMenu = () => {
        navLinks.classList.remove('show-menu');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
    };

    const toggleMenu = () => {
        const isOpen = navLinks.classList.contains('show-menu');
        isOpen ? closeMenu() : openMenu();
    };

    // 1. Toggle menu on button click
    navToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleMenu();
    });

    // 2. Close menu when clicking outside of navToggle or navLinks
    document.addEventListener('click', (e) => {
        if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
            closeMenu();
        }
    });

    // 3. Close menu when pressing the Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('show-menu')) {
            closeMenu();
            navToggle.focus(); // Return focus back to toggle button
        }
    });

    // 4. Auto-close menu when a navigation link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => closeMenu());
    });
});
