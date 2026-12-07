function factorial(num) {
  if (num < 0) {
    console.log("factorial is not defined for nagative numbers");
  } else if (num === 0 || num === 1) {
    return 1;
  } else {
    return num * factorial(num - 1);
  }
}
console.log(factorial(5));
