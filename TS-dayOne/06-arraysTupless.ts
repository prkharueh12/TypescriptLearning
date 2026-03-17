console.log("*********Arrays:**********");
let numbers: number[] = [1, 2, 3, 4, 5];
console.log(numbers);
let fruits: string[] = ["Apple", "Banana", "Cherry"];
console.log(fruits);

//method1
let largestNumber = (numList:number[]):number =>{
let lNum:number = 0;
for (let index in numList) {
   if(numList[index] > lNum){
    lNum =numList[index];
   }
}
return lNum;
};
console.log("The lagest num is: " + largestNumber(numbers));

// built in method
/**
 * Spreads the elements of the numList array as individual arguments to Math.max()
 * The spread operator (...) unpacks array elements, allowing Math.max() to compare
 * multiple numbers instead of receiving a single array parameter
 * 
 * @example
 * const nums = [5, 2, 8, 1];
 * Math.max(...nums); // Returns 8 (equivalent to Math.max(5, 2, 8, 1))
 */
let maxNumber = (numList: number[]): number => {
  return Math.max(...numList);
};
console.log("The lagest num using built-in is: " + maxNumber(numbers));


console.log("*********Generic Arrays:**********");

let employees: Array<string> = ["Alice", "Bob", "Charlie"];
console.log(employees);

let scores: Array<number>=[10.15,20];
console.log(scores);

let mixedArray: Array<string | number> = ["Hello", 42, "World", 3.14];
console.log(mixedArray);

let mixData: Array <any> = ["Hello", 42, true, { name: "Alice" }, [1, 2, 3]];


console.log("*********Tuples:**********");
let person: [string, number] = ["Alice", 30];
console.log(person);
let employee: [number, string, boolean] = [101, "Bob", true];
console.log(employee);

console.log("*********Array of Tuples:**********"); 
let students: [number, string][] = [
  [1, "John"],
  [2, "Jane"],      
  [3, "Doe"]
];
console.log(students);


console.log("*********Function Arrays:**********");

let searchN =  (name: string, listNames: string[]): boolean => {
  for (let i = 0; i < listNames.length; i++) {
    if (listNames[i] === name) {
      return true;
    }
  }
  return false;
};

let namesList: string[] = ["Alice", "Bob", "Charlie"];
console.log(searchN("Bob", namesList)); // true
console.log(searchN("David", namesList)); // false