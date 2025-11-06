// const prompt = require("prompt-sync")();

// function students(name){
//     s1
//     s2

// }
// students("Aizaer");
// students("Von");
// students("Ali");




// console.log("hello " + name + "!");
// function greet(name){
//     console.log(`hello , ${name} + "!"`);
// }

// function oneplusavg(x,y){
//     return 1+(x+y)/2
// }

// let a=1;
// let b=3;
// let c=4;

// console.log("one plus average of a and b is", oneplusavg(a,b));
// console.log("one plus average of b and c is", oneplusavg(b,c));
// console.log("one plus average of a and c is", oneplusavag(a,c));




// function getArea(radius=2){
//     return 3.14*radius*radius;
// }
// console.log(getArea(5));
// console.log(getArea());





// function greet(name) {
// console.log('Hello ' + name);
// }
// greet("John");



// function login(){
// console.log(`Logged In succesfully `);
// }
// login();
// //calling the function

// function login(){
//     console.log(`John Logged in succesfully`);
//     //not possible to reuse for other user
//     (hardcore)
// }
// login()
// //user-John



// function login(username){
//     //logic (recieving parameters)
//     console.log(`${username}, loggin in succesfullly`);

// }
// login(`John`)
// login(`Jane`); // 2nd user (can be able to reuse for any number)



// function login(username, password){
//     console.log(`${username}, logged in successfully`)

// }
// login(`John` , `secret`);
// login(`Jane`);

// number1 = inputnumber()                              //call function / get furst number                                                     
// console.log("thank you")
// number2 = inputnumber()
// console.log(number1 * number1 - number2 * number2)

// function inputnumber()
// {
//     let input= prompt("enter a number");
//     let number1= number(input);
//     while(isNan(number1))
// { 
//     console.log("this is not a number");
//     input = prompt("enter a number");
//     number1 = number(input);
// }
// return number1;
// }


// let x = 10;
// if (true){
//     let y = 20;
//     var z = 30;
//     console.log(x + y + z);

// }
// // y is not visible here
// console.log(x + z);


// const halve = function(n) { 
//     return n / 2;
// };

// let n = 10;
// console.log(halve(100));

// console.log(n);


const  square1 = (x) => {return x * x; };
const  square2 = x => x * x;


function chicken(){
    return egg();
}
function egg() {
    return chicken();
}
console.log(chicken() + " came first.");


