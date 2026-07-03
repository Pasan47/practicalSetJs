console.log("1. I am at the front of the line.");

// This callback is our "waiter" being sent to the background
setTimeout(() => {
  console.log("2. I am the food arriving later (the callback).");
}, 2000);

console.log("3. I am at the end of the line, but I run before the food!");
