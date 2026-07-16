// ===============================
// JavaScript Operators Assignment
// ===============================

// 1. Operator
// An operator is a symbol that performs an operation on one or more values.
// Example: +, -, *, /, ==, ===

// 2. Expression
// An expression is a combination of values, variables, and operators that produces a result.
// Example: 5 + 3, age >= 18

console.log("===== OPERATOR AND EXPRESSION =====");

let a = 10;
let b = 5;

console.log("Addition Expression:", a + b);

// ===============================
// Arithmetic Operators
// ===============================

console.log("\n===== ARITHMETIC OPERATORS =====");

console.log("Addition (+):", a + b);
console.log("Subtraction (-):", a - b);
console.log("Multiplication (*):", a * b);
console.log("Division (/):", a / b);
console.log("Modulus (%):", a % b);
console.log("Exponent (**):", a ** b);

let num = 5;
num++;
console.log("Increment (++):", num);

num--;
console.log("Decrement (--):", num);

// ===============================
// == vs ===
// ===============================

console.log("\n===== COMPARISON =====");

console.log("5 == '5':", 5 == "5"); // true
console.log("5 === '5':", 5 === "5"); // false

// == compares only the value.
// === compares both the value and the data type.

// ===============================
// Operator Precedence
// ===============================

console.log("\n===== OPERATOR PRECEDENCE =====");

let result1 = 10 + 5 * 2;
console.log("10 + 5 * 2 =", result1);

let result2 = (10 + 5) * 2;
console.log("(10 + 5) * 2 =", result2);

// Multiplication happens before addition unless parentheses are used.

// ===============================
// Product Price Calculator
// ===============================

console.log("\n===== PRODUCT PRICE CALCULATOR =====");

let product1 = 2500;
let product2 = 3500;
let product3 = 1500;

// Calculate Total Price
let totalPrice = product1 + product2 + product3;

// Apply Discount (10%)
let discount = totalPrice * 0.1;

// Final Amount
let finalAmount = totalPrice - discount;

// Check if Final Amount exceeds ₦6000
let exceedsValue = finalAmount > 6000;

// Display Results
console.log("Product 1 Price: ₦" + product1);
console.log("Product 2 Price: ₦" + product2);
console.log("Product 3 Price: ₦" + product3);

console.log("Total Price: ₦" + totalPrice);
console.log("Discount (10%): ₦" + discount);
console.log("Final Amount: ₦" + finalAmount);

console.log("Does the final amount exceed ₦6000?");
console.log(exceedsValue);
