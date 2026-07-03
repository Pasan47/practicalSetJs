// 1. The Subject
const registrationForm = document.querySelector("#signup-form");
const usernameInput = document.querySelector("#username");
const feedback = document.querySelector("#feedback");

// 2. Input Pattern: Live Feedback
// Triggers every time the user types a character
usernameInput.addEventListener("input", (event) => {
  const value = event.target.value;

  if (value.length < 3) {
    feedback.textContent = "Too short!";
  } else {
    feedback.textContent = "Looks good!";
  }
});

// 3. Submit Pattern: Batch Processing
// Triggers only when the user clicks submit or hits Enter
registrationForm.addEventListener("submit", (event) => {
  // CRITICAL: Prevent page refresh
  event.preventDefault();

  // Create an object from the form data
  const formData = new FormData(event.target);
  const userObject = {
    username: formData.get("username"),
    timestamp: new Date().toISOString(),
  };

  console.log("Form Submitted. Object created:", userObject);
});
