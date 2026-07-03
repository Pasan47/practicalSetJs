// Creating and adding an element
const container = document.getElementById("app");
const newElement = document.createElement("div");
newElement.textContent = "Hello, World!";
newElement.className = "box";
container.appendChild(newElement);

// Updating an element
const el = document.querySelector(".box");
el.textContent = "Updated Content";

// Removing an element
el.remove();
