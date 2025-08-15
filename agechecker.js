const birthYear = 1990;
const currentYear = new Date().getFullYear();

const age = currentYear - birthYear;

console.log("You are " + age + " years old.");

if (age >= 65) {
  console.log("You are a senior citizen.");
} else if (age >= 18) {
  console.log("You are old enough to vote.");
} else {
  console.log("You are not old enough to vote yet.");
}
