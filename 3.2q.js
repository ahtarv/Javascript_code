let num = Math.floor(Math.random() * 100)+1;

while(1==1){
	let guess = Number(prompt("Enter the guess number"));
	if(guess>num){
		console.log("Lower")
	}
	else if(guess<num){
		console.log("Higher")
	}
	else{
		console.log("you win");
		break;
	}
}
