let num = ["85", "97", "44", "37", "76", "60"];

let avg = 0;

for (let i = 0; i < num.length; i++) {
    avg += Number(num[i]); 
}

avg = avg / num.length; 

console.log(avg); 
