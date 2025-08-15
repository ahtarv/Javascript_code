let birthYearInput = prompt("Please enter your birth year:");
let birthYear = parseInt(birthYearInput);

const currentYear = 2024;
let age = currentYear - birthYear;

if (age >= 65) {
  console.log("You are a senior citizen.");
} else if (age >= 18) {
  console.log("You are old enough to vote.");
} else {
  console.log("You are not old enough to vote.");
}
