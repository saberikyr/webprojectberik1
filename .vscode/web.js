// Modal functionality
const contactBtn = document.getElementById('contactBtn');
const contactModal = document.getElementById('contactModal');
const closeBtn = document.getElementById('closeBtn');

// Open modal when button is clicked
contactBtn.addEventListener('click', function() {
    contactModal.classList.add('active');
});

// Close modal when close button is clicked
closeBtn.addEventListener('click', function() {
    contactModal.classList.remove('active');
});

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
    if (event.target === contactModal) {
        contactModal.classList.remove('active');
    }
});

// Handle form submission
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    contactForm.reset();
    contactModal.classList.remove('active');
});

// Smooth hover effect on project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});