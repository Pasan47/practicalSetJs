// The "Listen"
const btn = document.querySelector("#submit-btn");

// The "Subscription"
btn.addEventListener("click", (event) => {
  // The "Action"
  console.log("User clicked:", event.target);
});
