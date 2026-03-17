// 1.forEach()- this will iterate throuh an array
// Syntax: array.forEach(function(value,index,array){});
console.log("*********forEach():**********");
let teams: string[] = ["ManU", "Arsenal", "Chelsea", "Villa"];

teams.forEach(function(element, index){
//console.log(`${index}`, `${element}`);
console.log(index, element);
});

//forEach() using arrow function
teams.forEach((element)=>{
console.log(element.toLocaleUpperCase());
});

//2. map() create a new array after interacting with each element in the original array. SHOULD return the same length of array.
console.log("*********map():**********");
let data:number[]= [2,5,7,8,9];
let mulTwo:number[] = data.map((element)=>element*2);
console.log(mulTwo);

//3. filter() create a new array after satifying function with each element in the original array. After filtering, SHOULD return few or same number of element
console.log("*********filter():**********");

let players: string[] = ["Cunha", "Mbeumo", "Mainoo", "Martinez"];
let mPlayers: string[] = players.filter((element) => element.startsWith('M'));
console.log(mPlayers);

//[2,5,7,8,9]
let evenNum = data.filter((d) => d%2==0); 
console.log(evenNum); //[ 2, 8 ]

//4. some() [boolean] return True if some element meet with condition, else False

//5. every() [boolean] return True if all element meet with condition, else False