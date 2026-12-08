let text = "i am revising the javascript";

console.log("text =>", text);

// split() method

console.log("split method =>", text.split(""));
console.log("split method =>", text.split("e"));

// substring() method

console.log("substring method =>", text.substring(8, 1));
console.log("slice method =>", text.slice(8, 1));

console.log("substring method =>", text.substring(5));
console.log("slice method =>", text.slice(5));

console.log("substring method =>", text.substring(-8, 1));
console.log("slice method =>", text.slice(-8, 1));

console.log("substring method =>", text.substring(-1));
console.log("slice method =>", text.slice(-1));

// tolowerCase() method

let textCap = "I AM REVISING THE JAVASCRIPT ";

console.log("tolowercase method =>", textCap.toLowerCase());

// toUpperCase() method

console.log("toupperCase method =>", text.toUpperCase());

text = "     javascript     ";

console.log("length =>", text.length);

// trim() method

console.log("trim method =>", text.trim());

// trimStart() method

text = text.trimStart();
console.log("length after trim start =>", text.length);

// trimEnd() method

text = text.trimEnd();
console.log("length after trim end =>", text.length);
