const form = document.getElementById('contactForm');
const feedbackDiv = document.getElementById('submission-feedback');

form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission
    
    // 3. Implement client-side form validation... [cite: 100]
    if (validateForm()) {
        // If validation passes
        feedbackDiv.innerHTML = '<p style="color: green;">Form submitted successfully! (No actual submission was performed.)</p>';
        form.reset();
    } else {
        // If validation fails, feedback is handled within validateForm
        feedbackDiv.innerHTML = '<p style="color: red;">Please correct the errors in the form.</p>';
    }
});

function validateForm() {
    let isValid = true;

    // Get input elements
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    // Validate Name (Must not be empty)
    if (nameInput.value.trim() === '') {
        displayError('name', 'Name is required.');
        isValid = false;
    } else {
        clearError('name');
    }

    // Validate Email (Must not be empty and must be a valid format)
    if (emailInput.value.trim() === '') {
        displayError('email', 'Email is required.');
        isValid = false;
    } else if (!isValidEmail(emailInput.value.trim())) {
        displayError('email', 'Please enter a valid email address.');
        isValid = false;
    } else {
        clearError('email');
    }

    // Validate Message (Must not be empty and minimum length)
    if (messageInput.value.trim() === '') {
        displayError('message', 'Message is required.');
        isValid = false;
    } else if (messageInput.value.trim().length < 10) {
        displayError('message', 'Message must be at least 10 characters long.');
        isValid = false;
    } else {
        clearError('message');
    }

    return isValid;
}

// Simple email validation regex
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// 4. Provide feedback to the user about validation errors. [cite: 101]
function displayError(fieldId, message) {
    const errorElement = document.getElementById(`${fieldId}-error`);
    const inputElement = document.getElementById(fieldId);
    errorElement.textContent = message;
    inputElement.classList.add('invalid'); // Add class for styling invalid input
}

function clearError(fieldId) {
    const errorElement = document.getElementById(`${fieldId}-error`);
    const inputElement = document.getElementById(fieldId);
    errorElement.textContent = '';
    inputElement.classList.remove('invalid'); // Remove class when valid
}