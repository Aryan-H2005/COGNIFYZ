// script.js
const userInfoDiv = document.getElementById('user-info');
const apiUrl = 'https://jsonplaceholder.typicode.com/users/1';

fetch(apiUrl)
    .then(response => response.json())
    .then(data => {
        userInfoDiv.innerHTML = `
            <h2>${data.name}</h2>
            <p><strong>Username:</strong> ${data.username}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Phone:</strong> ${data.phone}</p>
        `;
    })
    .catch(error => {
        userInfoDiv.innerHTML = `<p>Error fetching data: ${error}</p>`;
    });