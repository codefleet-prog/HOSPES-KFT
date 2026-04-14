/**
 * Hospes Kft. - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-list a');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('overlow-hidden');
        });

        // Close menu when clicking a link
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('overlow-hidden');
            });
        });
    }

    // 2. Smart Sticky Header & Active Nav State on Scroll
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('.section');
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
        // Smart Sticky Header
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
            if (window.scrollY > lastScrollY && window.scrollY > 150) {
                header.classList.add('header-hidden'); // Hide on scroll down
            } else {
                header.classList.remove('header-hidden'); // Show on scroll up
            }
        } else {
            header.classList.remove('scrolled');
            header.classList.remove('header-hidden');
        }
        lastScrollY = window.scrollY;

        // Active Nav State
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // 3. Smooth Scrolling for anchor links (safeguard for cross-browser)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 4. Form Submission Mock Alert (Since there's no backend specified)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            alert(`Köszönjük, ${name}! Az ajánlatkérését sikeresen rögzítettük. Hamarosan felvesszük Önnel a kapcsolatot.`);
            contactForm.reset();
        });
    }

    // 5. Update Footer Year dynamically
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});
