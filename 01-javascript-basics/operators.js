// Arithmetic
let price = 1500;
let quantity = 3;

const total = price * quantity;


// Assignment
let discount = 500;
discount += 200;

// Comparison
const isExpensive = total > 5000;

// Logical
const hasDiscount = discount > 0;
const canPurchase = isExpensive && hasDiscount;

//Ternary
const purchaseStatus = canPurchase ? "Discount available" : "Regular purchase";

console.log(`Total: ${total}`);
console.log(`Discount: ${discount}`);
console.log(`Exepensive: ${isExpensive}`);
console.log(`Can Purchase: ${canPurchase}`);
console.log(`Status: ${purchaseStatus}`);
