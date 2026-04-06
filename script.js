document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    
    // Sticky Header Logic
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('nav');

    mobileMenuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

    // Close mobile menu on link click
    const navLinksList = document.querySelectorAll('.nav-links a, .msg-owner-btn');
    navLinksList.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
        });
    });

    // Handle Membership Plan Selection -> Contact Form
    const planSelectBtns = document.querySelectorAll('.plan-select-btn');
    const interestSelect = document.getElementById('interest');

    planSelectBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update the select dropdown in the contact form
            const selectedPlan = e.target.getAttribute('data-plan');
            if (selectedPlan && interestSelect) {
                interestSelect.value = selectedPlan;
            }
        });
    });
});
