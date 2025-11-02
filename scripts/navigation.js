// Enhanced Navigation with Card Style
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('section');
const navContainer = document.querySelector('.nav-container');
const hamburger = document.querySelector('.hamburger');

// Set active navigation button
function setActiveNav(targetId) {
    navButtons.forEach(button => {
        button.classList.remove('active');
        if (button.getAttribute('data-target') === targetId) {
            button.classList.add('active');
        }
    });
}

// Navigation button click event
navButtons.forEach(button => {
    button.addEventListener('click', function() {
        const targetId = this.getAttribute('data-target');
        setActiveNav(targetId);
        
        // Scroll to section
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
        }
        
        // Close mobile menu if open
        if (navContainer.classList.contains('active')) {
            navContainer.classList.remove('active');
            hamburger.querySelector('i').classList.add('fa-bars');
            hamburger.querySelector('i').classList.remove('fa-times');
        }
    });
});

// Update active nav on scroll
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    setActiveNav(current);
});

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    navContainer.classList.toggle('active');
    hamburger.querySelector('i').classList.toggle('fa-bars');
    hamburger.querySelector('i').classList.toggle('fa-times');
});