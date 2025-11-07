let random = Math.floor(Math.random()*100) + 1;
let attempts = 0;
let guess;

while(guess !== random){
  attempts++;
  guess = Number(prompt("Guess a number between 1 and 100:"));
  if(isNaN(guess) || guess < 1 || guess > 100){
    console.log("Please enter a valid number between 1 and 100.");
    attempts--; // Don't count invalid inputs as attempts
    continue;
  }
  if(guess < random){
    console.log("Too low! Try again.");
  }
  else if(guess > random){
    console.log("Too high! Try again.");
  }
  else{
    console.log("Congratulations! You guessed the correct number", guess);
    console.log("It took you", attempts, "attempts!");
  }
}
