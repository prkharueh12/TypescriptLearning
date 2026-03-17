let age:number = 37;
console.log(typeof age); // number

let userName:string = "Park";
console.log(typeof userName); // string 

let isStudent:boolean = true;
console.log(typeof isStudent); // boolean 

let hobbies:string[] = ["Reading", "Traveling", "Cooking"];
console.log(typeof hobbies); // object (arrays are considered objects in JavaScript/TypeScript)


console.log(`My name is ${userName} and I am ${age} years old. I am a student: ${isStudent}. My hobbies are: ${hobbies.join(", ")}.`);