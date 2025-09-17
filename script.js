document.addEventListener('DOMContentLoaded', () => {
    // Get references to all the elements
    const inputNumber = document.getElementById('inputNumber');
    const conversionDirection = document.getElementById('conversionDirection');
    const convertButton = document.getElementById('convertButton');
    const resultText = document.getElementById('resultText');

    // Add an event listener to the convert button
    convertButton.addEventListener('click', () => {
        // Get the value from the input and the selected conversion type
        const inputValue = parseFloat(inputNumber.value);
        const direction = conversionDirection.value;

        // Check if the input is a valid number
        if (isNaN(inputValue)) {
            resultText.textContent = "Please enter a valid number.";
            resultText.classList.add('text-red-500');
            return;
        }

        let result;
        let unit1, unit2;

        // Perform the conversion based on the selected direction
        if (direction === 'kmToMi') {
            // Kilometers to Miles: 1 km = 0.621371 miles
            result = inputValue * 0.621371;
            unit1 = 'kilometers';
            unit2 = 'miles';
        } else {
            // Miles to Kilometers: 1 mi = 1.60934 kilometers
            result = inputValue * 1.60934;
            unit1 = 'miles';
            unit2 = 'kilometers';
        }

        // Format the result to two decimal places
        const formattedResult = result.toFixed(2);

        // Display the result on the page
        resultText.textContent = `${inputValue} ${unit1} is equal to ${formattedResult} ${unit2}.`;
        resultText.classList.remove('text-red-500'); // Reset color in case of a previous error
    });
});