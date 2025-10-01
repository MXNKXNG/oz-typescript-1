// string
let MyName: string = "Min";
console.log("string", MyName);

// number
let MyAge: number = 20;
console.log("number", MyAge);

// boolean
let hadDinner: boolean = false;
console.log("boolean", hadDinner);

// null
let user: string | null = null;

function login(userName: string) {
  return (user = userName);
}
function logout() {
  return (user = null);
}
console.log(login("Min"));
console.log(logout());

// any
let someValue: any = 100;
console.log("any number", someValue);

someValue = false;
console.log("change to boolean", someValue);

someValue = "tired";
console.log("change to string", someValue);
