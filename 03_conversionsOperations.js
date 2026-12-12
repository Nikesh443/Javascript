let score = undefined
console.log(typeof score);

let ValueInNumber = Number(score)
console.log(typeof ValueInNumber)
console.log(ValueInNumber)

// ======================Note================================================
// "33" ==> 33
// "33abc" ==> NaN
// true ==> 1; false =>0
// undefined ==> NaN


let isLoggedIn = 1

let booleanIsLoggedIn = Boolean(isLoggedIn)

console.log(typeof(booleanIsLoggedIn))

// ======================Note================================================
// 1 => true;
// 0 => false;
// "" => false;
// "Nikesh" => true


let SomeNumber = 33

let StringNumber = String(SomeNumber)
console.log(StringNumber)
console.log(typeof StringNumber)


// ***********************operations************************************

let value = 3
let negValue = - value
console.log(negValue)

console.log(2+2)
console.log(2**2)
console.log(2**3)
console.log(2/3)
console.log(2%3)


let str1 = "Hello"
let str2 = " Nikesh"

let str3 = str1 + str2

// console.log(str3)

console.log("1" + 2) // 12
console.log(1 + "3") // 13
console.log("1" + 2 + 2) // 122
console.log(1 + 2 + "3") // 33