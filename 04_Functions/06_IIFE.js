// IIFE (immediately invoked function expression) that run function immediately after its declaration .

// in that we have two parentheses : one for the function declaration and one for invocation.

(function iife() {
  console.log("this is immediately invoked function expression");
})();

// example-1

(function sum(a, b) {
  console.log("this is sum", a + b);
})(10, 20);
