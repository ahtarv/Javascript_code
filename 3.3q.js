let fullname = prompt("Enter your full name");

let username = "@";
username = username.concat(fullname); // store the result
let num = fullname.length;
username = username.concat(num); // store the result again

console.log(username);
