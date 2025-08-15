function vowels(name){
	let count = name
		.toLowerCase()
		.split("")
		.filter(ch => "aeiou".includes(ch))
		.length;
	console.log(count);
}
let name = prompt("Enter a string");
vowels(name);
