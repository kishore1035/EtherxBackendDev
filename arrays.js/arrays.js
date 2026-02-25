console.log("=== ARRAYS & OBJECTS EXAMPLE ===");
const fruits = ["Apple", "Banana", "Mango"];

console.log("First Fruit:", fruits[0]);

fruits.push("Orange");
console.log("After Push:", fruits);
fruits.forEach((fruit, index) => {
  console.log(`Index ${index}: ${fruit}`);
});
const person = {
  name: "Kishore",
  age: 21,
  role: "Developer"
};

console.log("Person Name:", person.name);

person.age = 22;
console.log("Updated Age:", person.age);