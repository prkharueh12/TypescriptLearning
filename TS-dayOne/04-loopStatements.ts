console.log("*********While Loop:**********");
let i: number = 1;
while (i <= 10) {
  console.log(i);
  i++;
}

console.log("*********for loop:**********");


for (let j: number = 1; j <= 20; j++) {
 let printText: String ;
 if(j%3 === 0 && j%5 === 0) {
  printText = "FizzBuzz";
  } else if(j%3 === 0) {
  printText = "Fizz";
  } else if(j%5 === 0) {
  printText = "Buzz";
  } else {
  printText = j.toString();
  }         
  console.log(printText);
}

console.log("*********for...of loop:**********"); 
let cars: string[] = ["Lamborghini", "Ferrari", "Porsche", "Bugatti", "McLaren"];

// for...of loop to iterate through the cars array and print each car name.
for (let superCar of cars) {
  console.log(superCar);
} 

let randomCar: string = cars[Math.floor(Math.random() * cars.length)];
console.log(`Randomly selected car: ${randomCar}`);

console.log("*********for...in loop:**********");
for (let index in cars) {
  console.log(`Index: ${index}, Car: ${cars[index]}`);
}

