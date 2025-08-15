let word = prompt("Enter a word");
let reversedWord = "";
for (let i = word.length - 1; i >= 0; i--) {
  reversedWord += word[i];
}

if (word === reversedWord) {
  console.log(word + " is a palindrome.");
} else {
  console.log(word + " is not a palindrome.");
}
