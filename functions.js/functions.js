console.log("=== FUNCTIONS EXAMPLE ===");
function add(a, b) {
  return a + b;
}

console.log("Normal Function:", add(5, 10));
const multiply = function(a, b) {
  return a * b;
};

console.log("Function Expression:", multiply(5, 4));
const subtract = (a, b) => {
  return a - b;
};

console.log("Arrow Function:", subtract(10, 3));
const square = num => num * num;

console.log("Short Arrow:", square(6));