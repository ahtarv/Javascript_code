let numbersInput = prompt("Enter numbers separated by a comma (e.g., 10,20,30):");
let stringArray = numbersInput.split(",");
let numbers = [];

for (let i = 0; i < stringArray.length; i++) {
  numbers.push(parseInt(stringArray[i]));
}

let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum = sum + numbers[i];
}

let average = sum / numbers.length;

console.log("The sum is: " + sum);
console.log("The average is: " + average);
