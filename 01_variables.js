const accountId = 144553
let accountEmail = "nikesh33@gmail.com"
var accountPassword = "12345"
accountCity = "Jaipur"

let accountState;

// accountId = 2   // not allowed

accountEmail = "hc@gmail.com"
accountPassword = "212121"
accountCity =  "Kathmandu"

console.log("accountId")

/*
prefer not to use VAR
because of issue in  block scope and functional scope

*/

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])
