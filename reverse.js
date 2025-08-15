let myString = prompt("Enter a string to reverse:");
let reversedString = "";

for (let i = myString.length - 1; i >= 0; i--) {
  reversedString = reversedString + myString[i];
}

console.log(reversedString);
