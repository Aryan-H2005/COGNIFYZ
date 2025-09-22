// script.js
const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');

form.addEventListener('submit', function(event) {
    if (!nameInput.value.trim() || !emailInput.value.trim() || !emailInput.checkValidity()) {
        event.preventDefault(); // Prevent form submission
        alert('Please fill out all fields correctly!');
    } else {
        alert('Form submitted successfully!');
    }
});