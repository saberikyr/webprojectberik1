    // Modal functionality
    const contactBtn = document.getElementById('contactBtn');
    const contactModal = document.getElementById('contactModal');
    const closeBtn = document.getElementById('closeBtn');
    const contactForm = document.getElementById('contactFormElement');

    // Open modal when button is clicked
    contactBtn.addEventListener('click', function() {
        contactModal.classList.add('active');
    });

    // Close modal when close button is clicked
    closeBtn.addEventListener('click', function() {
        contactModal.classList.remove('active');
        contactForm.reset();
        document.getElementById('formMessage').style.display = 'none';
    });

    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === contactModal) {
            contactModal.classList.remove('active');
            contactForm.reset();
            document.getElementById('formMessage').style.display = 'none';
        }
    });

    // Handle form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const formMessage = document.getElementById('formMessage');
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // Create FormData object
        const formData = new FormData(contactForm);

        // Send AJAX request
        fetch('contact.php', {
                method: 'POST',
                body: formData
            })
            .then(response => {
                // Get response text first to check what we're getting
                return response.text().then(text => {
                    return {
                        ok: response.ok,
                        status: response.status,
                        text: text
                    };
                });
            })
            .then(result => {
                // Try to parse as JSON
                let data;
                try {
                    data = JSON.parse(result.text);
                } catch (e) {
                    console.error('Response text:', result.text);
                    throw new Error(`Server returned invalid response (Status: ${result.status}). Make sure contact.php is properly configured.`);
                }

                // Check if the response indicates success
                if (result.ok && data.success) {
                    formMessage.style.display = 'block';
                    formMessage.className = 'form-message success';
                    formMessage.textContent = data.message;

                    // Reset form
                    contactForm.reset();

                    // Close modal after 3 seconds
                    setTimeout(() => {
                        contactModal.classList.remove('active');
                        formMessage.style.display = 'none';
                    }, 3000);
                } else {
                    throw data;
                }
            })
            .catch(error => {
                formMessage.style.display = 'block';
                formMessage.className = 'form-message error';

                if (error.errors && Array.isArray(error.errors)) {
                    formMessage.textContent = error.errors.join(', ');
                } else if (error.message) {
                    formMessage.textContent = error.message;
                } else if (error.message) {
                    formMessage.textContent = error.message;
                } else {
                    formMessage.textContent = 'An error occurred. Please try again later.';
                }

                console.error('Form submission error:', error);
            })
            .finally(() => {
                // Reset button state
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
            });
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