// Hoisting is JavaScript's behavior of moving declarations (not initializations) to the top of their scope before the code executes.

var a;

console.log(a);

a = 10;

console.log(a);

// let

// console.log(b);

// let b = 10;

// const

// console.log(c);

// let c = 3.14;

// function

greet();

function greet() {
  console.log("Good morning");
}
