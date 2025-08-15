function findLongestWord(sentence) {
  let words = sentence.split(" ");
  let longest = "";

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) {
      longest = words[i];
    }
  }

  return longest;
}

let mySentence = prompt("Enter a sentence");
let longest = findLongestWord(mySentence);
console.log("The longest word is: " + longest);
