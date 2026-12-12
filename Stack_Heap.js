// stack (Primitive), Heap(Non-primitive)

let myYoutubename = "Nikeshwagle30@dotcom"

let anothername = myYoutubename
anothername = "chaiaurcode"

console.log(myYoutubename)
console.log(anothername)

let userOne = {
    email:"nikesh@gmail.com",
    upi: "user@667"
}

let userTwo = userOne

userTwo.email = "user@gmail.com"

console.log(userOne.email);
console.log(userTwo.email);