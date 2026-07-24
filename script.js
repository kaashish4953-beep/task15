// Array example
const array = [4, 8, 2, 11, 6, 7, 10];

// Find maximum number
function findMax(arr) {
  return Math.max(...arr);
}

// Calculate sum of all elements
function calculateSum(arr) {
  return arr.reduce((acc, curr) => acc + curr, 0);
}

// Count odd numbers
function countOddNumbers(arr) {
  return arr.filter(num => num % 2 !== 0).length;
}

// Dummy array for testing
const dummyArray = [1, 2, 3, 4, 5];

// Display results
console.log("Maximum number:", findMax(array));
console.log("Sum of all elements:", calculateSum(array));
console.log("Count of odd numbers:", countOddNumbers(array));
console.log("Dummy array:", dummyArray);