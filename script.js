// ==========================================
// script.js - All the JavaScript for PawsHome
// ==========================================


// --- 1. MOBILE MENU TOGGLE ---
// This function opens/closes the mobile dropdown menu
function toggleMenu() {
  // Get the mobile menu element from HTML
  var menu = document.getElementById("mobileMenu");

  // If it has 'open' class, remove it (close menu)
  // If it does not have 'open' class, add it (open menu)
  menu.classList.toggle("open");
}


// --- 2. PET FILTER FUNCTION ---
// This function shows only pets of the selected type
function filterPets(type) {

  // Get all pet cards on the page
  var allCards = document.querySelectorAll(".pet-card");

  // Get all filter buttons
  var allButtons = document.querySelectorAll(".filter-btn");

  // Remove 'active' style from all buttons first
  allButtons.forEach(function(btn) {
    btn.classList.remove("active");
  });

  // Find the button that was clicked and make it active
  // We check the button's text to match it with the type
  allButtons.forEach(function(btn) {
    // toLowerCase makes comparison case-insensitive
    if (btn.textContent.toLowerCase().includes(type) || type === "all" && btn.textContent === "All") {
      btn.classList.add("active");
    }
  });

  // Loop through every pet card
  allCards.forEach(function(card) {
    // Read the data-type attribute from the card (e.g., "dog", "cat")
    var cardType = card.getAttribute("data-type");

    // If 'all' is selected, show every card
    // Otherwise, only show cards matching the selected type
    if (type === "all" || cardType === type) {
      card.classList.remove("hidden"); // Show the card
    } else {
      card.classList.add("hidden");    // Hide the card
    }
  });
}


// --- 3. SHOW ADOPTION FORM MODAL ---
// This function opens the popup when "Adopt Me" is clicked
function showAdoptForm(petName) {

  // Update the modal heading with the pet's name
  document.getElementById("modalTitle").textContent = "Adopt " + petName;

  // Update the modal description text
  document.getElementById("modalText").textContent =
    "You want to adopt " + petName + "! Fill in your details and we will call you soon.";

  // Clear any old values in the form fields
  document.getElementById("adoptName").value = "";
  document.getElementById("adoptEmail").value = "";
  document.getElementById("adoptPhone").value = "";

  // Show the modal by adding the 'open' class
  document.getElementById("modalOverlay").classList.add("open");
}


// --- 4. CLOSE MODAL ---
// This function hides the popup modal
function closeModal() {
  // Remove 'open' class to hide the modal
  document.getElementById("modalOverlay").classList.remove("open");
}


// --- 5. SUBMIT ADOPTION FORM ---
// This runs when the user clicks "Submit Request" in the modal
function submitAdoption() {

  // Read values from the form fields
  var name  = document.getElementById("adoptName").value.trim();
  var email = document.getElementById("adoptEmail").value.trim();
  var phone = document.getElementById("adoptPhone").value.trim();

  // Make sure all fields are filled in
  if (name === "" || email === "" || phone === "") {
    alert("Please fill in all the fields!");
    return; // Stop the function here
  }

  // Show a thank you message
  alert("Thank you, " + name + "! We received your adoption request and will contact you at " + email + " soon.");

  // Close the modal after submitting
  closeModal();
}


// --- 6. CONTACT FORM SUBMIT ---
// This runs when the contact form is submitted
function sendMessage(event) {

  // Prevent the page from reloading (default form behaviour)
  event.preventDefault();

  // Read the user's name from the form
  var name = document.getElementById("userName").value.trim();

  // Show a thank-you message below the form
  var msgEl = document.getElementById("successMsg");
  msgEl.textContent = "Thank you, " + name + "! Your message has been sent. We will reply soon.";

  // Clear all form fields after submit
  document.getElementById("userName").value = "";
  document.getElementById("userEmail").value = "";
  document.getElementById("userMessage").value = "";
}


// --- 7. ANIMATED COUNTING NUMBERS ---
// This animates the stats numbers counting up from 0
// It runs automatically when the page loads

function animateCount(elementId, targetNumber, duration) {
  // Get the element where we will display the number
  var element = document.getElementById(elementId);

  // Start from 0
  var current = 0;

  // Calculate how much to add each time
  // We update every 20 milliseconds
  var step = targetNumber / (duration / 20);

  // setInterval runs the code repeatedly every 20ms
  var timer = setInterval(function() {

    // Add the step value to current number
    current += step;

    // If we have reached the target, stop
    if (current >= targetNumber) {
      element.textContent = targetNumber + "+"; // Show final number with "+"
      clearInterval(timer);                      // Stop the timer
    } else {
      // Show the current number rounded down
      element.textContent = Math.floor(current) + "+";
    }

  }, 20); // Run every 20 milliseconds
}

// Start the counting animations when page loads
// Parameters: element ID, target number, duration in milliseconds
window.onload = function() {
  animateCount("adoptedCount", 520, 2000);  // Count to 520 in 2 seconds
  animateCount("happyCount",   480, 2000);  // Count to 480 in 2 seconds
  animateCount("rescuedCount", 700, 2000);  // Count to 700 in 2 seconds
};


// --- 8. CLOSE MODAL WITH ESCAPE KEY ---
// Press the Escape key on keyboard to close the modal
document.addEventListener("keydown", function(event) {
  // Check if the key pressed is "Escape"
  if (event.key === "Escape") {
    closeModal();
  }
});
