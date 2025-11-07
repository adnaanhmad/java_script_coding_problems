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
          while(n>0){
            var rem = n%10;
            sum += rem;
            n = Math.floor(n/10);
          }
          console.log(`The sum of digits is ${sum}`);
        }

        else{
        console.log("Please enter a positive number");
      }

    }
    
}