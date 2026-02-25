
console.log("=== ARRAY METHODS EXAMPLE ===");

const numbers = [10, 20, 30, 40, 50];
const doubled = numbers.map(num => num * 2);
console.log("Mapped (Doubled):", doubled);
const filtered = numbers.filter(num => num > 25);
console.log("Filtered (>25):", filtered);
const total = numbers.reduce((sum, num) => sum + num, 0);
console.log("Reduced (Sum):", total);
const users = [
  { name: "A", age: 18 },
  { name: "B", age: 25 },
  { name: "C", age: 30 }
];
const result = users
  .filter(user => user.age > 20)
  .map(user => user.name);

console.log("Users above 20:", result);