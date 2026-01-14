document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                menuBtn.innerHTML = '&times;'; 
                menuBtn.setAttribute('aria-expanded', 'true');
            } else {
                menuBtn.innerHTML = '&#9776;'; 
                menuBtn.setAttribute('aria-expanded', 'false');
            }
        });
    }
});
