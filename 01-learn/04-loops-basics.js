// ============================================
// LESSON 04: Loops — The Basics
// ============================================
// Imagine you work in the idealo warehouse.
// Your boss says: "Check every box on this shelf."
//
// You don't teleport to a random box.
// You start at box 0, check it, move to box 1,
// check it, move to box 2... until you reach the end.
//
// THAT is a loop.
//
//   You are here
//       ↓
//   ┌───────┬───────┬───────┬───────┬───────┐
//   │ Box 0 │ Box 1 │ Box 2 │ Box 3 │ Box 4 │
//   └───────┴───────┴───────┴───────┴───────┘
//   Start →  →  →  →  →  →  →  →  →  → End
//
// A loop just means: "Do this thing, once for each item."
// ============================================

// --- THE for LOOP ---

const prices = [899, 949, 879, 929, 859];
// → a shelf with 5 prices from 5 different shops

// Without a loop, you'd have to write every line:
console.log(prices[0]); // → grab item from slot 0 → 899
console.log(prices[1]); // → grab item from slot 1 → 949
console.log(prices[2]); // → grab item from slot 2 → 879
console.log(prices[3]); // → grab item from slot 3 → 929
console.log(prices[4]); // → grab item from slot 4 → 859
// What if there are 500 shops? You can't write 500 lines.

// The for loop does the same thing automatically:
console.log("\n--- Same thing with a loop ---");

for (let i = 0; i < prices.length; i++) {
  console.log(prices[i]);
}
// for (          → "I want to repeat something"
// let i = 0     → START: create a finger pointing at slot 0
// ;             → separator between the 3 parts
// i < prices.length → KEEP GOING? yes, while finger is before the end (5)
// ;             → separator
// i++           → AFTER EACH ROUND: move finger one slot to the right
// )             → end of the 3 rules
// {             → START of what to repeat
// console.log(prices[i]) → grab whatever the finger points at and print it
// }             → END of what to repeat
//
// What happens step by step:
//   i = 0 → is 0 < 5? YES → print prices[0] which is 899 → i becomes 1
//   i = 1 → is 1 < 5? YES → print prices[1] which is 949 → i becomes 2
//   i = 2 → is 2 < 5? YES → print prices[2] which is 879 → i becomes 3
//   i = 3 → is 3 < 5? YES → print prices[3] which is 929 → i becomes 4
//   i = 4 → is 4 < 5? YES → print prices[4] which is 859 → i becomes 5
//   i = 5 → is 5 < 5? NO  → STOP

// --- USING i TO NUMBER THINGS ---

console.log("\n--- Numbered price list ---");

for (let i = 0; i < prices.length; i++) {
  console.log(`Shop ${i + 1}: €${prices[i]}`);
}
// for (let i = 0       → finger starts at slot 0
// i < prices.length    → keep going while slots remain
// i++                  → move to next slot after each round
// `Shop ${i + 1}`      → show human-friendly number (1 not 0)
// prices[i]            → the price at the current slot
//
// Why i + 1? Computers count 0,1,2,3,4
//            Humans count   1,2,3,4,5
// Users want to see "Shop 1" not "Shop 0"

// --- ADDING LOGIC INSIDE THE LOOP ---
// Your boss says: "Flag anything under €900."

console.log("\n--- Price check ---");

for (let i = 0; i < prices.length; i++) {
  if (prices[i] < 900) {
    console.log(`Shop ${i + 1}: €${prices[i]} ✅ good deal`);
  } else {
    console.log(`Shop ${i + 1}: €${prices[i]} ❌ too expensive`);
  }
}
// for (let i = 0 ...    → same loop, going through each slot
// if (prices[i] < 900)  → CHECK: is this price less than 900?
// { ... }               → YES: print with green checkmark
// else { ... }          → NO: print with red X
//
// You can put ANY logic inside the { } of a loop.
// if/else, math, other variables — anything.

// --- BUILDING UP A RESULT ---
// A very common pattern: start with a value,
// update it in each round of the loop.

// "What's the total of all prices?"
let total = 0;
// → create a jar to collect the total, starts empty (0)

for (let i = 0; i < prices.length; i++) {
  total = total + prices[i];
}
// total = total + prices[i] → each round, add current price to the jar
//
//   Round 0: total = 0   + 899 = 899
//   Round 1: total = 899 + 949 = 1848
//   Round 2: total = 1848 + 879 = 2727
//   Round 3: total = 2727 + 929 = 3656
//   Round 4: total = 3656 + 859 = 4515

console.log(`\nTotal of all prices: €${total}`);
// → "Total of all prices: €4515"

// Same pattern to find the cheapest:
let cheapest = prices[0];
// → assume the first price is the cheapest (our starting guess)

for (let i = 1; i < prices.length; i++) {
  if (prices[i] < cheapest) {
    cheapest = prices[i];
  }
}
// let i = 1                → start at slot 1 (we already have slot 0)
// if (prices[i] < cheapest) → is this one cheaper than our best so far?
// cheapest = prices[i]     → YES: this is the new cheapest
//
//   Start:   cheapest = 899
//   Round 1: 949 < 899? NO  → cheapest stays 899
//   Round 2: 879 < 899? YES → cheapest becomes 879
//   Round 3: 929 < 879? NO  → cheapest stays 879
//   Round 4: 859 < 879? YES → cheapest becomes 859

console.log(`Cheapest price: €${cheapest}`);
// → "Cheapest price: €859"

// ============================================
// EXERCISES
// ============================================

const shops = ["Saturn", "MediaMarkt", "Amazon", "Otto", "Cyberport"];

// Exercise 1:
// Use a for loop to print each shop name.
// Just the name, nothing fancy.

console.log("\n--- Exercise 1 ---");
// YOUR CODE HERE:

for (let i = 0; i < shops.length; i++) {
  console.log(shops[i]);
}
// Exercise 2:
// Use a for loop to print each shop with a number:
// "1. Saturn"
// "2. MediaMarkt"
// etc.

console.log("\n--- Exercise 2 ---");
// YOUR CODE HERE:

for (let i = 0; i < shops.length; i++) {
  console.log(`${i + 1}. ${shops[i]}`);
}

// Exercise 3:
// Find the HIGHEST rating using the "building up" pattern.
// Start with let highest = ratings[0], then loop and compare.
// Print: "Highest rating: 4.8"

const ratings = [3.5, 4.2, 4.8, 3.9, 4.5];

console.log("\n--- Exercise 3 ---");
// YOUR CODE HERE:

let highest = ratings[0];
for (let i = 1; i < ratings.length; i++) {
  if (ratings[i] > highest) {
    highest = ratings[i];
  }
}
console.log(`Highest rating: ${highest}`);
// Exercise 4:
// Count how many shops have names longer than 5 characters.
// Start with let count = 0, then loop.
// Hint: "Saturn".length gives you 6
// Print: "X shops have long names"

console.log("\n--- Exercise 4 ---");
// YOUR CODE HERE:

let count = 0;
for (let i = 0; i < shops.length; i++) {
  if (shops[i].length > 5) {
    count++;
  }
}
console.log(`${count} shops have long names`);

// ============================================
// Run: node 01-learn/04-loops-basics.js
// Show me your output when done.
// ============================================
