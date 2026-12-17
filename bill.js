// bill.js - split the bill between friends
// Number("ten") prints NaN (Not a Number), because "ten" is a word,
// not digits, so JavaScript cannot turn it into a number.

const billText = "87";
const friends = 4;
const wallet = 25;

// text -> number
const bill = Number(billText);

// % gives the remainder after division
const leftover = bill % friends;

// each friend's whole share
const share = (bill - leftover) / friends;

// is the number of friends even or odd?
const isEven = friends % 2 === 0;

// combined check with &&: enough money AND bill above 0
const canPay = wallet >= share && bill > 0;

console.log("Bill:", bill);
console.log("Each pays:", share);
console.log("Leftover:", leftover);
console.log("Friends count is even:", isEven);
console.log("Wallet is enough and bill > 0:", canPay);
console.log(Number("ten"));
