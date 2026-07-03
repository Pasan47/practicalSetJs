// if else if else
let score = 85;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else {
  console.log("Grade: C or lower");
}

// switch case
let day = "Monday";

switch (day) {
  case "Monday":
    console.log("Start of the work week");
    break;
  case "Friday":
    console.log("Almost the weekend");
    break;
  default:
    console.log("Just another day");
}

//if else statements
let username = "";

// Instead of: if (username !== "" && username !== null && username !== undefined)
if (username) {
  console.log("Welcome, " + username);
} else {
  console.log("Username is missing."); // This will run because "" is falsy
}
