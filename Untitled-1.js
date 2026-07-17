//1 
const result = Number("123") + 7;
console.log(result); // 130 
//2
function checkValid(value) {
  return !value ? "Invalid" : "Valid";
}
console.log(checkValid(0)); // "Invalid"
//3
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  console.log(i); // 1, 3, 5, 7, 9
}
//4
const numbers = [1, 2, 3, 4, 5];
const evens = numbers.filter(num => num % 2 === 0);
console.log(evens); // [2, 4]
//5
function mergeArrays(arr1, arr2) {
  return [...arr1, ...arr2];
}
console.log(mergeArrays([1, 2, 3], [4, 5, 6])); // [1, 2, 3, 4, 5, 6]
//6
function getDay(num) {
  switch (num) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid day";
  }
}
console.log(getDay(2)); // "Monday"
//7 
const words = ["a", "ab", "abc"];
const lengths = words.map(word => word.length);
console.log(lengths); // [1, 2, 3]
//8
function checkDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) return "Divisible by both";
  if (num % 3 === 0) return "Divisible by 3 only";
  if (num % 5 === 0) return "Divisible by 5 only";
  return "Not divisible by 3 or 5";
}
console.log(checkDivisible(15)); // "Divisible by both"
//9 
const square = (num) => num * num;
console.log(square(5)); // 25
//10
function formatPerson({ name, age }) {
  return `${name} is ${age} years old`;
}
const person = { name: 'John', age: 25 };
console.log(formatPerson(person)); // "John is 25 years old"
//11 
function sumAll(...nums) {
  return nums.reduce((total, num) => total + num, 0);
}
console.log(sumAll(1, 2, 3, 4, 5)); // 15
//12
function delayedSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Success"), 3000);
  });
}

delayedSuccess().then(message => console.log(message)); // "Success" 
//13 
function findLargest(arr) {
  return Math.max(...arr);
}
console.log(findLargest([1, 3, 7, 2, 4])); // 7
//14
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys({ name: "John", age: 30 })); // ["name", "age"]
//15
function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords("The quick brown fox")); // ["The", "quick", "brown", "fox"]
//  //essay 
// 1. What is the difference between forEach and for...of? When would you use each?

// forEach is an array method that executes a callback function for each element in an array. It is suitable for simple operations where you need to process every element and do not need to stop or control the loop.

// for...of is a loop used to iterate over the values of iterable objects. It provides more control over the iteration and supports statements such as break and continue. It is also more suitable when using asynchronous operations with await.

// Therefore, forEach is preferred for simple synchronous array iteration, while for...of is preferred when more control over the loop is required.

// 2. What is hoisting and what is the Temporal Dead Zone (TDZ)?

// Hoisting is JavaScript's behavior of processing declarations before executing the code. Function declarations are fully hoisted, while var declarations are hoisted and initialized with undefined.

// The Temporal Dead Zone (TDZ) is the period between entering a block scope and the point where a variable declared with let or const is initialized. During this period, accessing the variable causes a ReferenceError.

// Although let and const declarations are hoisted, they remain uninitialized until the declaration is reached. This uninitialized period is called the TDZ.

// 3. What are the main differences between == and ===?

// == is called loose equality. It compares values and may perform automatic type coercion when the two operands have different types.

// === is called strict equality. It compares both the value and the data type without performing type coercion.

// In general, === is preferred because it provides more predictable and safer comparisons.

// 4. Explain how try-catch works and why it is important in async operations.

// try-catch is used to handle runtime errors. Code that may throw an error is placed inside the try block, and if an error occurs, execution moves to the catch block, where the error can be handled.

// In asynchronous operations, especially when using async/await, try-catch is important for handling rejected Promises and errors such as network failures, invalid responses, or database errors. It prevents unhandled errors and allows the application to respond gracefully.

// 5. What’s the difference between type conversion and coercion?

// Type conversion is the explicit conversion of a value from one data type to another by the programmer.

// Type coercion is the implicit and automatic conversion of a value from one data type to another performed by JavaScript during an operation.

// The main difference is that conversion is intentional and controlled by the programmer, while coercion happens automatically according to JavaScript's rules.