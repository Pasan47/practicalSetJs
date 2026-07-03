// --- Primitive Data Types ---
// String: Textual data
greeting = "Hello";
console.log(` ${greeting} data type is ${typeof greeting}`);
console.log(``);

// Number: Floating-point and integers
integer = 42;
console.log(`${integer} data type is ${typeof integer}`);
console.log(`${integer}`);

floatingPoint = 3.14;
console.log(`${floatingPoint} data type is ${typeof floatingPoint}`);
// BigInt: Arbitrary precision integers (note the 'n' suffix)
bigNumber = 9007199254740991n;
console.log(`${bigNumber} data type is ${typeof bigNumber}`);

// Boolean: Logical true or false
isReady = true;
// Undefined: Variable declared but not assigned
unassigned = undefined;
// Null: Intentional absence of value
emptyValue = null;
// Symbol: Unique and immutable identifier
uniqueId = Symbol("id");
// --- Non-Primitive Data Type ---
// Object: Complex data collections
user = {
  name: "Alice",
  age: 33,
};
console.log(`${user} is the type of ${typeof user}`);
console.log(
  `${user.name} data type of ${typeof user.name}, ${user.age} data type of ${typeof user.age}`,
);

// Logging to verify
/*console.log({
  greeting,
  integer,
  floatingPoint,
  bigNumber,
  isReady,
  unassigned,
  emptyValue,
  uniqueId,
  user,
});*/

let training = "JavaScript";
var course = "Node.js";
const framework = "Express.js";
//framework = "React.js"; // This will throw an error because 'framework' is a constant and cannot be reassigned.
/*if (true) {
  var name = "Alice";
}
// This works! 'name' leaked out of the if-block because var ignores it.
console.log(name);*/
/*if (true) {
  let age = 30;
  const city = "Colombo";
}
// This throws a ReferenceError. The block scope successfully kept these variables hidden.
console.log(age);*/
