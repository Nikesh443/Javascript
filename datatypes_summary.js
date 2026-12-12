// primitive data types (call by value)==> changes in copy not in direct memory

// 7 categories: string , Number , Bool, null, undefined, Symbol, BigInt


const score = 100;
const ScoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId); // false

// Reference (Non Primitive)

// Array, objects, Functions

const heros = ["Shaktiman","naagraj","doga"]

let obj = {
    name:"Nikesh",
    age:22,
}


const myFunc = function(){
    console.log("Hello world");
}