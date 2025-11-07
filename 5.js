var pr = prompt("Enter a number:");

if(pr === null){
  console.log('cancelled');
}
else{
  var n = Number(pr);

  if(isNaN(n)){
    console.log("Invalid Number");
  }
  else{
    if(n>0){
      var fact = 1;
      for(var i=1; i<=n; i++){
        fact *= i;
      }
      console.log(`The factorial  of first ${n} natural numbers is ${fact}`);
    }
    else{
      console.log("Please enter a positive number");
    }
  }
}