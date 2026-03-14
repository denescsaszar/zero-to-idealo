// ============================================
// LESSON 01: What is an Array?
// ============================================
// At idealo, when a user searches "iPhone", the backend
// sends back a LIST of results. That list is an array.
//
// An array is just an ordered list of things.
// Think of it like a numbered shelf in a warehouse:
//
//   Slot 0      Slot 1      Slot 2      Slot 3
//   ┌─────────┬─────────┬─────────┬─────────┐
//   │ "Saturn"│"MediaM."│ "Amazon"│  "Otto" │
//   └─────────┴─────────┴─────────┴─────────┘
//
// Each slot has a NUMBER (index), starting from 0.
// Not 1. This trips up beginners. Always 0.
// ============================================

// --- Creating an array ---
// Square brackets, items separated by commas.

const shops = ["Saturn", "MediaMarkt", "Amazon", "Otto"];

// That's it. You now have 4 shops in order.
// Run this file: node 01-learn/01-what-is-an-array.js

console.log(shops);
// → ["Saturn", "MediaMarkt", "Amazon", "Otto"]

// Arrays can hold anything: strings, numbers, mixed
const prices = [899, 949, 879, 929];
const mixed = ["iPhone", 899, true]; // works, but avoid in real code

// An empty array is also valid — you'll fill it later
const results = [];

// --- Why arrays? ---
// At idealo you deal with:
// - arrays of PRODUCTS (search results)
// - arrays of PRICES (from different shops)
// - arrays of SHOPS (who sells the product)
// - arrays of REVIEWS (user ratings)
//
// Almost everything comes back from the API as an array.

// ============================================
// EXERCISES — try these yourself below
// ============================================

// Exercise 1:
// Create an array called `categories` with 4 idealo
// product categories. Example: "Smartphones", "Laptops", etc.
// Then console.log it.

// YOUR CODE HERE:

const categories = ["Smartphones", "Laptops", "Tablets", "TVs"];
console.log(categories);

// Exercise 2:
// Create an array called `ratings` with 5 star ratings
// (numbers from 1 to 5) for a product.
// Then console.log it.

// YOUR CODE HERE:

const ratings = [1, 2, 3, 4, 5];
console.log(ratings);

// Exercise 3:
// Create an EMPTY array called `wishlist`.
// Then console.log it. What does an empty array look like?

// YOUR CODE HERE:

const wishlist = [];
console.log(wishlist);

// ============================================
// When you're done, run: node 01-learn/01-what-is-an-array.js
// Check your output makes sense, then move to lesson 02.
// ============================================
