function filterMarks(arr) {
    return arr.filter(mark => mark >= 90);
}

let m = Number(prompt("Enter the number of students:"));
let n = [];
for (let i = 0; i < m; i++) {
    n[i] = Number(prompt(`Enter the marks for student ${i + 1}:`));
}

n = filterMarks(n);
console.log("Marks >= 90:", n);
