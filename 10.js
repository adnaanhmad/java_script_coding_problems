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
      var sum = 0;
      var copy = n;
      while(n>0){
        var rem = n%10;
        var fact = 1;
        for(var i=1; i<=rem; i++){
          fact *= i;
        }
        sum += fact;
        n = Math.floor(n/10);
      }
      if(sum === copy){
        console.log(`${copy} is a Strong Number`);
      }
      else{
        console.log(`${copy} is not a Strong Number`);
    }
    }
    else{
      console.log("Please enter a positive number");
    }
  }
}  