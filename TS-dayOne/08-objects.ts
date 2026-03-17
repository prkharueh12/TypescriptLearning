//Objects: properties & behavior
//         variables & methods
//         collection of key and value pairs

//Method# 1
let profile = {
  name: "Mainoo",
  position:"Midfiler",
  number: "47",
  club:"ManU",
  details():string {
    return `${this.name} plays ${this.position}, in number ${this.number} for ${this.club}`;
  }
}

console.log(profile.name);
console.log(profile.details());

/*Yes, you can use arrow functions inside objects, but there's an important caveat for your case: arrow functions don't have their own this binding—they inherit this from the enclosing scope.

In your example, you need this to reference the profile object's properties. With an arrow function, this would refer to the outer scope (the global object or module context) instead, breaking your code. */


//Create our own **type** to make an object
//Method# 2
type Product= {
  name: string,
  price: number,
  getInfo: ()=>string
};

//this is an object
let bookOne: Product = {
  name: "Java",
  price: 50,
  getInfo() {
    return `${this.name} costs ${this.price} dollars`;
  }
}
console.log(bookOne.getInfo());


// using class- prefer to be used for object creation
//Method# 3

class Person {
  age: number;
  firstName: string;
  lastName: string;
  static gender: string;

//constructor is meant to assign value to variables. No need retrun
  constructor(age:number, firstName:string, lastName:string){
    this.age = age;
    this.firstName = firstName;
    this.lastName = lastName;
  }

  getFullName():string {
    return `${this.firstName}, ${this.lastName}`;
  }

  getInfo():string{
    return `${this.firstName}, ${this.lastName}, age: ${this.age} `;
  }

  static changeGender(gender:string): void {
    Person.gender = gender;
  }
} 

let personOne = new Person(37, "Benjamin", "Sesko");
console.log(personOne.getInfo());

/*For staic properties/methods: common/shared across all the objects
                                accessed via class name directly
                                modified using any object
*/