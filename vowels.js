let text = prompt("Enter some text to count the vowels:");
let vowelCount = 0;
const vowels = "aeiou";

for (let i = 0; i < text.length; i++) {
  let char = text[i];
  if (vowels.includes(char)) {
    vowelCount++;
  }
}

console.log("The number of vowels is: " + vowelCount);
