var pr = prompt("Enter a number:");

if(pr === null){
    console.log("User cancelled the prompt.");
}
else{
  var n = Number(pr);
  if(isNaN(n)){
    console.log("Invalid Number");
  }
  else{
    if(n>0){
      console.log(isPrime(n));
    }
      
    else{
      console.log("Please enter a positive number");
    }
  }
}

function isPrime(n){
  if(n<=1) return false;
  if(n===2) return true;
  if(n%2===0) return false;
  for(var i=3; i<=Math.floor(Math.sqrt(n)); i+=2){
    if(n%i===0) return false;
  }
  return true;
}