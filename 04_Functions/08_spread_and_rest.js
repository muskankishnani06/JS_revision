// the spread operator is used to expand or spread elements of an array or object

let numbers = [1, 2, 3, 4, 5, 6, 7, 8];

console.log(...numbers);

let fruits = ["banana", "chiku", "berry", "apple", "graps"];

console.log(...fruits);

const shopItem = [...fruits];

shopItem.push("strawbarry");

console.log("fruits", fruits);

console.log("shop Items", shopItem);

const person = [
  {
    name: "dexeter",
    city: "bvn",
  },
  {
    name: "tokyo",
    city: "surat",
  },
];

const personList = [...person];

console.log("person list", personList);

// rest

function game(...game) {
  console.log("i am playing", ...game);
  console.log("i am playing", game[0]);
}

game("mario", "GTA-6");
