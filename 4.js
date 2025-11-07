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
      var sum = 0;
      for(var i=1; i<=n; i++){
        sum += i;
      }
      console.log(`The sum of first ${n} natural numbers is ${sum}`);
    }
    else{
      console.log("Please enter a positive number");
    }
  }
}