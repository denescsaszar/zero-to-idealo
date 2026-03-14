// ============================================
// LESSON 03: Adding & Removing Elements
// ============================================
// At idealo, data changes constantly. New shops list
// products, shops remove products, prices update.
// You need to know how to add and remove from arrays.
//
// There are 4 core methods. Think of the array as a queue
// of people at a checkout:
//
//   FRONT                              END
//   ┌───────┬───────┬───────┬───────┬───────┐
//   │ Shop1 │ Shop2 │ Shop3 │ Shop4 │ Shop5 │
//   └───────┴───────┴───────┴───────┴───────┘
//   ← unshift/shift               push/pop →
//
//   END operations (push/pop) = FAST
//   FRONT operations (unshift/shift) = SLOW
// ============================================

// --- push() — add to the END ---
// A new shop starts selling the product.

const shops = ["Saturn", "Amazon", "Otto"];
shops.push("MediaMarkt");
console.log(shops); // ["Saturn", "Amazon", "Otto", "MediaMarkt"]

// You can push multiple at once:
shops.push("Cyberport", "Alternate");
console.log(shops);
// ["Saturn", "Amazon", "Otto", "MediaMarkt", "Cyberport", "Alternate"]

// --- pop() — remove from the END ---
// Last shop stopped selling.

const removed = shops.pop();
console.log(removed); // "Alternate" — pop RETURNS what it removed
console.log(shops); // Alternate is gone

// --- unshift() — add to the FRONT ---
// A premium partner gets top placement.

shops.unshift("Apple Store");
console.log(shops); // ["Apple Store", "Saturn", "Amazon", ...]

// --- shift() — remove from the FRONT ---
// Premium deal expired, remove from top.

const removedFirst = shops.shift();
console.log(removedFirst); // "Apple Store"
console.log(shops); // back to Saturn first

// --- WHY IS FRONT SLOW? ---
// When you add/remove at the front, EVERY other element
// has to shift one position. With 1 million products,
// that's 1 million moves.
//
//   unshift("X"):
//   Before: [A, B, C, D]
//           ↓  ↓  ↓  ↓     everything moves right
//   After:  [X, A, B, C, D]
//
//   push("X"):
//   Before: [A, B, C, D]
//                        ↓   only one operation
//   After:  [A, B, C, D, X]
//
// In an interview, if they ask "how would you optimize this?"
// the answer is: use push/pop instead of unshift/shift when possible.

// --- REAL IDEALO SCENARIO ---
// You're building a "recently viewed products" feature.
// New views go to the front, max 5 items.

const recentlyViewed = [];

function viewProduct(product) {
  // Add to front (most recent first)
  recentlyViewed.unshift(product);

  // Keep max 5
  if (recentlyViewed.length > 5) {
    recentlyViewed.pop(); // drop the oldest
  }
}

viewProduct("iPhone 15");
viewProduct("Galaxy S24");
viewProduct("Pixel 8");
viewProduct("iPad Pro");
viewProduct("MacBook Air");
viewProduct("Sony WH-1000XM5"); // this pushes iPhone out

console.log("\n--- Recently Viewed ---");
console.log(recentlyViewed);
// Sony is first (newest), iPhone is gone (oldest, exceeded 5)

// ============================================
// EXERCISES
// ============================================

// Exercise 1:
// You have a wishlist. Add "AirPods Pro" and "Bose QC45"
// to the END. Then console.log it.

const wishlist = ["MacBook Air", "iPad Mini"];

// YOUR CODE HERE:

wishlist.push("AirPods Pro", "Bose QC45");
console.log(wishlist);

// Exercise 2:
// A user removes the last item from their wishlist.
// Use the right method, store what was removed in a variable,
// and console.log both the removed item AND the remaining wishlist.

// YOUR CODE HERE:

const removedItem = wishlist.pop();
console.log(removedItem); // "Bose QC45"
// ["MacBook Air", "iPad Mini"]
//const removed = wishlist.pop();
//console.log(`Removed: ${removed}, Remaining: ${wishlist}`);

console.log(wishlist);

// Exercise 3:
// Build a "price alert" queue. Newest alerts go to the front.
// Start with this array and add two new alerts to the FRONT:
// - "Galaxy S24 dropped to €699"
// - "MacBook Air dropped to €999"
// Then console.log the array.

const priceAlerts = ["iPhone 15 dropped to €899"];

// YOUR CODE HERE:

priceAlerts.unshift(
  "Galaxy S24 dropped to €699",
  "MacBook Air dropped to €999",
);
console.log(priceAlerts);
// Exercise 4 (real interview question):
// You have a list of products, maximum 3 allowed.
// Write code that adds "Dyson V15" to the end,
// but ONLY if the list has fewer than 3 items.
// If it's full, console.log "Wishlist full!"
// Test it with both arrays below (uncomment one at a time).

const wishlistA = ["iPhone", "iPad"]; // has room
// const wishlistA = ["iPhone", "iPad", "Mac"]; // full

// YOUR CODE HERE:

if (wishlistA.length < 3) {
  wishlistA.push("Dyson V15");
  console.log(wishlistA);
} else {
  console.log("Wishlist full!");
}

// ============================================
// Run: node 01-learn/03-add-and-remove.js
// Show me your output when done.
// ============================================
