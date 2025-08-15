function vowels(name) {
    let chars = name.split(""); 
    let count = 0;

    for (let i = 0; i < chars.length; i++) {
        let ch = chars[i].toLowerCase(); 
        if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
            count++;
        }
    }

    console.log(count);
}

let nameInput = prompt("Enter a string");
vowels(nameInput);
