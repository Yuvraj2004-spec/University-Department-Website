// Contact Form Handling

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
});

function handleFormSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const formData = {
        firstName: form.querySelector('#firstName').value,
        lastName: form.querySelector('#lastName').value,
        email: form.querySelector('#email').value,
        phone: form.querySelector('#phone').value,
        subject: form.querySelector('#subject').value,
        message: form.querySelector('#message').value
    };

    // Validate form
    if (!validateForm(formData)) {
        return;
    }

    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
    submitButton.disabled = true;

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Show success message
        const formSuccess = document.getElementById('formSuccess');
        formSuccess.style.display = 'block';
        
        // Reset form
        form.reset();
        
        // Reset button
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;

        // Hide success message after 5 seconds
        setTimeout(() => {
            formSuccess.style.display = 'none';
        }, 5000);

        // In production, you would send data to your backend:
        /*
        fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        .then(response => response.json())
        .then(data => {
            // Handle success
            formSuccess.style.display = 'block';
            form.reset();
        })
        .catch(error => {
            // Handle error
            alert('Error sending message. Please try again.');
        })
        .finally(() => {
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        });
        */
    }, 1500);
}

function validateForm(data) {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showError('Please enter a valid email address');
        return false;
    }

    // Phone validation (if provided)
    if (data.phone) {
        const phoneRegex = /^[0-9]{10}$/;
        const cleanPhone = data.phone.replace(/\D/g, '');
        if (cleanPhone.length > 0 && !phoneRegex.test(cleanPhone)) {
            showError('Please enter a valid 10-digit phone number');
            return false;
        }
    }

    // Check required fields
    if (!data.firstName || !data.lastName || !data.email || !data.subject || !data.message) {
        showError('Please fill in all required fields');
        return false;
    }

    return true;
}

function showError(message) {
    // Create error alert
    const existingAlert = document.querySelector('.alert-danger');
    if (existingAlert) {
        existingAlert.remove();
    }

    const alert = document.createElement('div');
    alert.className = 'alert alert-danger mt-3';
    alert.innerHTML = `<i class="fas fa-exclamation-circle me-2"></i>${message}`;
    
    const form = document.getElementById('contactForm');
    form.parentNode.insertBefore(alert, form.nextSibling);

    // Remove alert after 5 seconds
    setTimeout(() => {
        alert.remove();
    }, 5000);
}

// Real-time validation for email
document.addEventListener('DOMContentLoaded', () => {
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (this.value && !emailRegex.test(this.value)) {
                this.classList.add('is-invalid');
            } else {
                this.classList.remove('is-invalid');
            }
        });

        emailInput.addEventListener('input', function() {
            this.classList.remove('is-invalid');
        });
    }
});