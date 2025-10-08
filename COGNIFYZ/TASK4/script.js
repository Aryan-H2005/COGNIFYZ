// Function to generate a random hex color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Get the button and body elements
const button = document.getElementById('colorChangeButton');
const body = document.body;

// 2. Write JavaScript code... to change the background color when the button is clicked. [cite: 82]
button.addEventListener('click', function() {
    const newColor = getRandomColor();
    body.style.backgroundColor = newColor;
    // 3. Test the functionality by clicking the button and observing the background color change. [cite: 83]
    console.log(`Background color changed to: ${newColor}`);
});