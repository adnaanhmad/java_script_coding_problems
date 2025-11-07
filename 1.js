// let ans = prompt("Enter your age: ");

// if (isNaN(ans)){
//     console.log("Please enter a valid number");
// }
// else if(ans >= 18){
//     console.log("You can vote");
// }
// else{
//     console.log("You cannot vote");
// }

let amount =  Number(prompt("What is the final amount?"));

if(amount < 0){
  console.log("Invalid Amount");
}
else if(amount >0 && amount <= 5000){
  console.log(`No tax needed. Your payable amount is ${amount}`);
}
else if(amount > 5000 && amount <=7000){
  console.log(`Your payable amount is ${amount - Math.floor((5*amount)/100)}`);
}
else if (amount > 7000 && amount <=9000){
  console.log(`Your payable amount is ${amount - Math.floor((10*amount)/100)}`);
}
else{
    console.log(`Your payable amount is ${amount - Math.floor((20*amount)/100)}`);
}