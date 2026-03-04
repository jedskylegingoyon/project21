// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Mobile navigation toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true' ? false : true;
            navMenu.classList.toggle('show');
            navToggle.setAttribute('aria-expanded', expanded);
        });
        
        // close menu when any link is clicked
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('show');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // 2. Dark mode toggle
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    if (localStorage.getItem('darkMode') === 'enabled') {
        body.classList.add('dark-mode');
        themeToggle.textContent = '☀️ Light mode';
    }
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('darkMode', 'enabled');
            themeToggle.textContent = '☀️ Light mode';
        } else {
            localStorage.setItem('darkMode', 'disabled');
            themeToggle.textContent = '🌓 Dark mode';
        }
    });

    // 3. ACTIVE NAVIGATION STATE - ALL BUTTONS SAME COLOR
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // Function to set active link
    function setActiveLink(clickedLink) {
        // Remove active state from all links
        navLinks.forEach(link => {
            link.removeAttribute('aria-current');
        });
        
        // Add active state to clicked link
        clickedLink.setAttribute('aria-current', 'page');
    }
    
    // Add click event to each nav link
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            setActiveLink(this);
        });
    });
    
    // Set About as active by default
    const aboutLink = document.querySelector('.nav-menu a[href="#about"]');
    if (aboutLink) {
        aboutLink.setAttribute('aria-current', 'page');
    }

    // 4. Form validation
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const formFeedback = document.getElementById('formFeedback');

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;
            
            nameError.textContent = '';
            emailError.textContent = '';
            formFeedback.textContent = '';

            if (!nameInput.value.trim()) {
                nameError.textContent = 'Name is required.';
                isValid = false;
            }

            const email = emailInput.value.trim();
            if (!email) {
                emailError.textContent = 'Email is required.';
                isValid = false;
            } else if (!/^\S+@\S+\.\S+$/.test(email)) {
                emailError.textContent = 'Enter a valid email address.';
                isValid = false;
            }

            if (isValid) {
                formFeedback.style.color = '#16a34a';
                formFeedback.textContent = '✓ Submit successfully!';
                nameInput.value = '';
                emailInput.value = '';
            } else {
                formFeedback.style.color = '#dc2626';
                formFeedback.textContent = 'Please try again.';
            }
        });
    }
});