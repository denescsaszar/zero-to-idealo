// ============================================
// LESSON 05: for...of and forEach
// ============================================
// You now know the for loop. It's powerful but verbose.
// Sometimes you don't need the index (the finger position).
// You just want to grab each item off the shelf.
//
// That's what for...of does.
//
//   for loop:    "Go to slot 0, grab it. Slot 1, grab it..."
//   for...of:    "Just hand me each item, one by one."
//
//   ┌───────┬───────┬───────┬───────┬───────┐
//   │ 899   │  949  │  879  │  929  │  859  │
//   └───┬───┴───┬───┴───┬───┴───┬───┴───┬───┘
//       ↓       ↓       ↓       ↓       ↓
//    hand me  hand me  hand me  hand me  hand me
// ============================================

// --- for...of ---

const shops = ["Saturn", "MediaMarkt", "Amazon", "Otto", "Cyberport"];

console.log("--- for...of ---");

for (const shop of shops) {
  console.log(shop);
}
// for (            → "I want to repeat something"
// const shop       → each round, put the current item in a variable called "shop"
// of               → "from"
// shops            → the array to go through
// )                → end of the rule
// { console.log(shop) } → what to do with each item
//
// Read it like English: "for each shop of shops, print it"
//
// What happens:
//   Round 1: shop = "Saturn"     → print "Saturn"
//   Round 2: shop = "MediaMarkt" → print "MediaMarkt"
//   Round 3: shop = "Amazon"     → print "Amazon"
//   Round 4: shop = "Otto"       → print "Otto"
//   Round 5: shop = "Cyberport"  → print "Cyberport"
//   No more items → STOP

// --- When for...of is better than for ---
// Real idealo task: "Print all shop names"

// With for loop (works, but more code than needed):
for (let i = 0; i < shops.length; i++) {
  console.log(shops[i]);
}
// → you created i, checked i < length, did i++, used shops[i]
// → that's 4 things to manage, but you never used i for anything

// With for...of (same result, cleaner):
for (const shop of shops) {
  console.log(shop);
}
// → no i, no length, no [i]
// → just: give me each shop, I'll print it

// Rule of thumb:
// Do you NEED the index number? → use for loop
// You just need the values?     → use for...of

// --- for...of with logic ---
// "Find the cheapest price"

const prices = [899, 949, 879, 929, 859];
let cheapest = prices[0];
// → start with the first price as our guess

for (const price of prices) {
  if (price < cheapest) {
    cheapest = price;
  }
}
// for (const price of prices) → hand me each price, one by one
// if (price < cheapest)       → is this one cheaper than my best guess?
// cheapest = price             → YES: update my guess
//
//   Start:   cheapest = 899
//   price = 899 → 899 < 899? NO
//   price = 949 → 949 < 899? NO
//   price = 879 → 879 < 899? YES → cheapest = 879
//   price = 929 → 929 < 879? NO
//   price = 859 → 859 < 879? YES → cheapest = 859

console.log(`\nCheapest: €${cheapest}`);
// → "Cheapest: €859"

// We didn't need to know WHICH slot it was in.
// We just needed the value. Perfect for for...of.

// ============================================
// --- forEach ---
// ============================================
// forEach is a METHOD on the array (like push, pop).
// You give it a function, and it runs that function
// once for each item.
//
// Think of it like hiring a helper:
// "Hey array, for each of your items, do THIS."

console.log("\n--- forEach ---");

shops.forEach((shop) => {
  console.log(shop);
});
// shops.forEach(    → "Hey shops array, for each of your items..."
// (shop)            → "...call it 'shop'..."
// =>                → "...and then do this:"
// { console.log(shop) } → print it
// );                → done
//
// What happens (same as for...of):
//   Calls your function with "Saturn"
//   Calls your function with "MediaMarkt"
//   Calls your function with "Amazon"
//   Calls your function with "Otto"
//   Calls your function with "Cyberport"

// --- forEach gives you the index too ---
// That's its superpower over for...of.

console.log("\n--- forEach with index ---");

shops.forEach((shop, index) => {
  console.log(`${index + 1}. ${shop}`);
});
// shops.forEach(       → "for each item..."
// (shop, index)        → "...give me the item AND its position"
// =>                   → "...then do this:"
// index + 1            → human-friendly number (1 not 0)
//
//   Calls with ("Saturn", 0)     → "1. Saturn"
//   Calls with ("MediaMarkt", 1) → "2. MediaMarkt"
//   Calls with ("Amazon", 2)     → "3. Amazon"
//   Calls with ("Otto", 3)       → "4. Otto"
//   Calls with ("Cyberport", 4)  → "5. Cyberport"

// --- WHEN TO USE WHICH (final answer) ---
//
// ┌──────────────────────────────────────────────┐
// │ Need the index to DO something?  → for loop  │
// │   (compare [i] with [i+1], etc.)             │
// │                                              │
// │ Just need each value?            → for...of  │
// │   (print it, check it, add it up)            │
// │                                              │
// │ Need value AND index, but just   → forEach   │
// │   for display? No early exit?                │
// └──────────────────────────────────────────────┘
//
// In interviews, for loop is the safest choice.
// It always works. for...of and forEach are just cleaner
// when you don't need index tricks.

// ============================================
// EXERCISES
// ============================================

const products = [
  { name: "iPhone 15", price: 899, shop: "Saturn" },
  { name: "Galaxy S24", price: 749, shop: "Amazon" },
  { name: "Pixel 8", price: 599, shop: "Otto" },
  { name: "iPad Pro", price: 1099, shop: "MediaMarkt" },
];

// Exercise 1:
// Use for...of to print each product name.
// Just the name: "iPhone 15", "Galaxy S24", etc.

console.log("\n--- Exercise 1 ---");
// YOUR CODE HERE:

// Exercise 2:
// Use for...of to calculate the TOTAL of all prices.
// Start with let total = 0.
// Print: "Total: €3346"

console.log("\n--- Exercise 2 ---");
// YOUR CODE HERE:

// Exercise 3:
// Use forEach with index to print a numbered list:
// "1. iPhone 15 — €899 at Saturn"
// "2. Galaxy S24 — €749 at Amazon"
// etc.

console.log("\n--- Exercise 3 ---");
// YOUR CODE HERE:

// Exercise 4 (think about which loop to use):
// Find the product with the LOWEST price.
// Print: "Best deal: Pixel 8 at €599 from Otto"
// Write a comment explaining which loop you chose and why.

console.log("\n--- Exercise 4 ---");
// YOUR CODE HERE:

// ============================================
// Run: node 01-learn/05-loops-forof-foreach.js
// Show me your output when done.
// ============================================
