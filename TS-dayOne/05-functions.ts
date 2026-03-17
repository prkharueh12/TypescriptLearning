console.log("*********Anonymous Functions:**********");
let greet = function(name: string) {
  console.log(`Hello, ${name}!`);
};

greet("Park");

let multiply = function(a: number, b: number): number {
  return a * b;
};

console.log(multiply(5, 3));    

console.log("*********Arrow Functions:**********");
let greetArrow = () => {console.log("Hello This is an Arrow Function!") };
greetArrow();

// Arrow function with parameters and return type. one line function without curly braces and return statement.
let add = (x: number, y: number): number => x + y;
console.log(add(5, 15));