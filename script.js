// 1. Select the display screen and all buttons
const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

// 2. Loop through every button to add a click event listener
buttons.forEach(button => {
    button.addEventListener('click', () => {
        // Get the text content of the clicked button (e.g., "7", "+", "=")
        const btnValue = button.innerText;

        // 3. Logic based on which button was clicked
        if (btnValue === 'C') {
            // clear the display
            display.value = '';
        } 
        else if (btnValue === '=') {
            // Calculate the result
            try {
                // The HTML uses 'x' for multiplication, but JS needs '*'
                // We create a temporary string where we replace 'x' with '*'
                let expression = display.value.replace(/x/g, '*');
                
                // eval() takes the string (e.g., "2+2") and runs it as math
                display.value = eval(expression);
            } catch (error) {
                // If the user enters invalid math (e.g., "5++"), show Error
                display.value = 'Error';
            }
        } 
        else {
            // If it's a number or operator, add it to the display
            display.value += btnValue;
        }
    });
});