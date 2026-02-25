console.log("=== VARIABLES EXAMPLE ===");
var city = "Bangalore";
var city = "Chennai";
console.log("var city:", city);
let age = 20;
age = 21;
console.log("let age:", age);
const country = "India";
console.log("const country:", country);


if (true) {
  let insideBlock = "I am block scoped";
  console.log(insideBlock);
}

const numbers = [1, 2, 3];
numbers.push(4);
console.log("Modified const array:", numbers);