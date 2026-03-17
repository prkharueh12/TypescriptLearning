let numOne: number = 10,
  numTwo: number = 20;

console.log(numOne + numTwo);
console.log(numOne - numTwo);
console.log(numOne * numTwo);
console.log(numOne / numTwo);
console.log(numOne % numTwo);

console.log("**********Relational Operators:**********");

console.log(numOne > numTwo); // false
console.log(numOne < numTwo); // true
console.log(numOne >= numTwo); // false
console.log(numOne <= numTwo); // true
console.log(numOne == numTwo); // false
console.log(numOne != numTwo); // true

console.log("**********Note:**********");
let numA: any = 10;
let numB: any = "10";
console.log(numA == numB); // true (compare values)
console.log(numA === numB); // false (strict equality, with type checking)

console.log("*********Expression:**********");

let yourAge: number = 5;
let decideVoting: string = yourAge >= 18 ? "You are eligible to vote." : "You are not eligible to vote.";
console.log(decideVoting);


console.log("*********Conditional statement:**********");

let checkNumber: number = 5896;
if(checkNumber % 2 === 0) {
  console.log(`${checkNumber} is an even number.`);
}else {
  console.log(`${checkNumber} is an odd number.`);    
}


function checkBrowser(browserName: string) {
  let company: string;
  switch (browserName.toLocaleLowerCase()) {
    case "chrome":
      company = "Google";
      break;
    case "firefox":
      company = "Mozilla";
      break;
    case "safari":
      company = "Apple";
      break;
    default:
      company = "Unknown";
  }
  console.log(`The browser is ${browserName} and the company is ${company}`);
}

checkBrowser("Chrome");
checkBrowser("Firefox");
checkBrowser("Safari");
checkBrowser("TestError");