const users = [
  { id: 1, name: "Alice", active: true },
  { id: 2, name: "Bob", active: false },
];

// Combine: Filter for active users, then Map to get just their names
const activeNames = users
  .filter((user) => user.active)
  .map((user) => console.log(user.name));

// seperate task
const numbers = [1, 2, 3, 4, 5];

const printnumbers = numbers.map((i) => console.log(i));
