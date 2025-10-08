const button = document.getElementById('fetchDataButton');
const container = document.getElementById('postsContainer');

// 1. Choose a public API (e.g., JSONPlaceholder) and understand its endpoints. [cite: 90]
const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=5'; // Fetching a small limit of posts

async function fetchPosts() {
    container.innerHTML = 'Loading posts...';
    try {
        // 2. Use fetch() in script.js to retrieve data from the API. [cite: 91]
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // 3. Parse the JSON data [cite: 92]
        const posts = await response.json();

        // Dynamically update the DOM to display the fetched information. [cite: 92]
        container.innerHTML = '<h2>Fetched Posts:</h2>';
        const ul = document.createElement('ul');

        posts.forEach(post => {
            const li = document.createElement('li');
            li.innerHTML = `
                <strong>ID: ${post.id}</strong><br>
                <strong>Title:</strong> ${post.title}<br>
                <p>${post.body.substring(0, 100)}...</p>
                <hr>
            `;
            ul.appendChild(li);
        });

        container.appendChild(ul);

    } catch (error) {
        console.error('Error fetching data:', error);
        container.innerHTML = `Error: ${error.message}`;
    }
}

button.addEventListener('click', fetchPosts);