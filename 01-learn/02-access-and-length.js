// ============================================
// LESSON 02: Accessing Elements & Length
// ============================================
// You have an array. Now how do you get stuff OUT of it?
//
// Remember the shelf:
//
//   Index:  0        1          2        3
//   ┌─────────┬─────────┬─────────┬─────────┐
//   │  899    │   949   │   879   │   929   │
//   └─────────┴─────────┴─────────┴─────────┘
//
// To grab an item, use its index in square brackets.
// ============================================

// --- Accessing by index ---

const prices = [899, 949, 879, 929];

console.log(prices[0]); // 899 — first element
console.log(prices[1]); // 949 — second element
console.log(prices[3]); // 929 — fourth (last) element

// What happens if you use an index that doesn't exist?
console.log(prices[10]); // undefined — no error, just nothing there

// --- Length ---
// .length tells you how many items are in the array.

console.log(prices.length); // 4

// Real idealo use case:
// "Showing 4 results for iPhone"
console.log(`Showing ${prices.length} results for iPhone`);

// --- Getting the LAST element ---
// This is an interview classic. The last index is always
// length minus 1. Why? Because indexing starts at 0.
//
// 4 items → indices 0, 1, 2, 3 → last is 3 → length(4) - 1

const lastPrice = prices[prices.length - 1];
console.log(`Most recently added price: €${lastPrice}`); // €929

// --- Changing an element ---
// You can overwrite any slot directly.

// A shop updated their price:
prices[1] = 919;
console.log(prices); // [899, 919, 879, 929]

// --- Real scenario at idealo ---
// The API returns search results. You need to show
// the first result, the last result, and the total count.

const searchResults = [
  "iPhone 15 Pro - Saturn - €1099",
  "iPhone 15 Pro - Amazon - €1049",
  "iPhone 15 Pro - Otto - €1079",
  "iPhone 15 Pro - MediaMarkt - €1059",
  "iPhone 15 Pro - Cyberport - €1039",
];

console.log("\n--- Search Results ---");
console.log(`First result: ${searchResults[0]}`);
console.log(`Last result: ${searchResults[searchResults.length - 1]}`);
console.log(`Total: ${searchResults.length} offers found`);

// ============================================
// EXERCISES
// ============================================

const topProducts = [
  "Samsung Galaxy S24",
  "MacBook Air M3",
  "Sony WH-1000XM5",
  "iPad Pro 12.9",
  "Dyson V15",
];

// Exercise 1:
// console.log the FIRST product and the LAST product.
// Do NOT hardcode the last index — use .length

// YOUR CODE HERE:

console.log(topProducts[0]);
console.log(topProducts[topProducts.length - 1]);

// Exercise 2:
// console.log how many products are in the array.
// Format it like: "idealo top products: X items"

// YOUR CODE HERE:

console.log(`idealo top products: ${topProducts.length} items`);

// Exercise 3:
// The Sony headphones got a new model name: "Sony WH-1000XM6"
// Update the array at the correct index, then console.log
// the whole array to verify.

// YOUR CODE HERE:

topProducts[2] = "Sony WH-1000XM6";
console.log(topProducts);

// Exercise 4 (think about this one):
// What is topProducts[5]? Why?
// console.log it and write a comment explaining why.

// YOUR CODE HERE:

console.log(topProducts[5]);
console.log(
  "Because the array has only 5 elements, the index 5 is out of bounds.",
);

// ============================================
// Run: node 01-learn/02-access-and-length.js
// When done, tell me your output.
// ============================================
