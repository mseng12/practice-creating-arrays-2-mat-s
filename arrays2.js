// =====================
// Task 1: Initialize the Array
// =====================

// Create array of size 7 and fill with "Hello"
let arr1 = new Array(7).fill("Hello");

console.log("Task 1:", arr1);


// =====================
// Task 2: Update Part of the Array
// =====================

// Change part of the array (index 2 to 4) to "Hi"
arr1.fill("Hi", 2, 5);

console.log("Task 2:", arr1);


// =====================
// Task 3: Populate with for loop
// =====================

// Create array of size 5
let arr2 = new Array(5);

// Fill using for loop
for (let i = 0; i < arr2.length; i++) {
  arr2[i] = i * 10;
}

console.log("Task 3:", arr2);