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
      for(var i=1; i<=Math.floor(n/2); i++){
        if(n % i === 0){
          console.log(i);
        }
      }
      console.log(n);
    }
    else{
      console.log("Please enter a positive number");
    }
  }
}  