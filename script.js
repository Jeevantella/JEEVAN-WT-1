// Function to print the resume page using the browser's print dialog
function printResume() {
    window.print();
}

// Wait for the HTML document to finish loading before running jQuery code
$(document).ready(function () {
    // Show or hide the Technical Skills section when the button is clicked
    $("#toggle-skills-btn").click(function () {
        $("#skills-section").toggle();
    });
});
