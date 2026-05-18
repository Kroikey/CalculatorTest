document.addEventListener('DOMContentLoaded', () => {
    // Get references to DOM elements
    const calculatorModal = document.getElementById('calculatorModal');
    const addBtn = document.getElementById('addBtn');
    const subtractBtn = document.getElementById('subtractBtn');
    const startValueInput = document.getElementById('startValue');
    const amountValueInput = document.getElementById('amountValue');
    const calculationResultSpan = document.getElementById('calculationResult');
    const errorMessageSpan = document.getElementById('errorMessage');
    const toggleThemeBtn = document.getElementById('toggleThemeBtn');

    // --- Configuration ---
    const API_BASE_URL = 'https://localhost:7185';
    const CALCULATOR_ENDPOINT = `${API_BASE_URL}/SimpleCalculator`;

    console.log("Frontend script loaded.");
    console.log("Configured API Endpoint:", CALCULATOR_ENDPOINT);
    console.log("Calculator Modal element:", calculatorModal);
    console.log("Toggle Theme Button element:", toggleThemeBtn);

    if (calculatorModal) {
        calculatorModal.addEventListener('show.bs.modal', function () {
            console.log("Calculator modal is opening. Resetting state.");
            errorMessageSpan.textContent = '';
            calculationResultSpan.textContent = '0';
            startValueInput.value = '0';
            amountValueInput.value = '0';
            calculationResultSpan.classList.remove('text-danger'); // Remove error styling if it was there
        });
    } else {
        console.error("Error: 'calculatorModal' element not found. Modal functionality may not work.");
    }


    // --- Calculator Operation Logic ---
    async function performCalculation(operation) {
        errorMessageSpan.textContent = ''; // Clear any previous errors
        calculationResultSpan.classList.remove('text-danger'); // Remove error styling on result span

        const start = parseFloat(startValueInput.value);
        const amount = parseFloat(amountValueInput.value);

        // Basic input validation
        if (isNaN(start) || isNaN(amount)) {
            errorMessageSpan.textContent = 'Please enter valid numbers for both Start Value and Amount.';
            calculationResultSpan.textContent = 'Error';
            calculationResultSpan.classList.add('text-danger'); // Add error styling
            return;
        }

        let adjustmentToSend;
        if (operation === 'add') {
            adjustmentToSend = amount; // For addition, send the amount as is
        } else if (operation === 'subtract') {
            adjustmentToSend = -amount; // For subtraction, send the negative of the amount
        } else {
            errorMessageSpan.textContent = 'Invalid operation requested.';
            calculationResultSpan.textContent = 'Error';
            calculationResultSpan.classList.add('text-danger');
            return;
        }

        try {
            // Construct the URL with query parameters for your HttpGet endpoint
            const url = new URL(CALCULATOR_ENDPOINT);
            url.searchParams.append('start', start.toString()); // Convert numbers to string for URL
            url.searchParams.append('adjustment', adjustmentToSend.toString());

            console.log(`Making ${operation} API call to: ${url.toString()}`);

            const response = await fetch(url.toString(), {
                method: 'GET', // Your controller uses [HttpGet]
                headers: {
                    'Content-Type': 'application/json', // Inform the server we expect JSON
                },
            });

            // Check if the API call was successful (status code 2xx)
            if (!response.ok) {
                // Try to get more detailed error information from the response body
                const errorDetails = await response.text(); // Get raw text for better error info
                console.error(`API returned ${response.status}: ${errorDetails}`);
                throw new Error(`API Error: ${response.status} ${response.statusText}. Details: ${errorDetails}`);
            }

            // Parse the JSON response. Your controller returns a decimal (which JS treats as a number).
            const result = await response.json();
            console.log("API Result:", result);

            // Display the result, formatted to 2 decimal places for consistency
            calculationResultSpan.textContent = result.toFixed(2);
            errorMessageSpan.textContent = ''; // Clear error message if successful

        } catch (error) {
            console.error('Calculation failed:', error);
            errorMessageSpan.textContent = `Error: ${error.message}. Check browser console for details.`;
            calculationResultSpan.textContent = 'Error';
            calculationResultSpan.classList.add('text-danger'); // Add error styling to result
        }
    }

    // Attach event listeners to the Add and Subtract buttons
    if (addBtn) addBtn.addEventListener('click', () => performCalculation('add'));
    else console.error("Error: 'addBtn' element not found.");

    if (subtractBtn) subtractBtn.addEventListener('click', () => performCalculation('subtract'));
    else console.error("Error: 'subtractBtn' element not found.");


    // --- Optional: Restyle Functionality (Point 9) ---
    // Ensure both elements exist before trying to attach event listener
    if (toggleThemeBtn && calculatorModal) {
        toggleThemeBtn.addEventListener('click', () => {
            console.log("Toggling dark theme on modal.");
            calculatorModal.classList.toggle('modal-dark-theme'); // Toggles a custom CSS class for dark theme
            if (calculatorModal.classList.contains('modal-dark-theme')) {
                toggleThemeBtn.textContent = 'Light';
            } else {
                toggleThemeBtn.textContent = 'Dark';
            }
        });
    } else {
        console.warn("Toggle theme button or calculator modal not found. Theme toggling will not work.");
    }
});