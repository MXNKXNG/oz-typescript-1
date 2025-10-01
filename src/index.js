// string
var MyName = "Min";
console.log("string", MyName);
// number
var MyAge = 20;
console.log("number", MyAge);
// boolean
var hadDinner = false;
console.log("boolean", hadDinner);
// null
var user = null;
function login(userName) {
    return (user = userName);
}
function logout() {
    return (user = null);
}
console.log(login("Min"));
console.log(logout());
// any
var someValue = 100;
console.log("any number", someValue);
someValue = false;
console.log("change to boolean", someValue);
someValue = "tired";
console.log("change to string", someValue);
