let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
 companies.shift();

let index = companies.indexOf("Uber");

if(index!== -1){
	companies[index] = "Ola";
}

companies.push("Amazon");
console.log(companies);
