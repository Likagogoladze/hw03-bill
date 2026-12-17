// split the bill between friends
const billText = "145";
const bill = Number(billText);
const friends = 4;
const wallet = 200;

const remainder = bill % friends;
const eachShareWhole = Math.floor(bill / friends);
const evenFriends =friends % 2 === 0;
const validBillAndEnoughCash = bill > 0 && wallet >= bill;

console.log(`Bill: $${bill.toFixed(2)}`);
console.log(`EachShare whole): $${eachShareWhole.toFixed(2)}`);
console.log(`Remainder: $${remainder.toFixed(2)}`);
console.log(`validBillAndEndEnoughCash: ${validBillAndEnoughCash}`);
 
console.log(Number("ten"));
//აჩვენებს NAN-ს, რადგან "Ten" არარიცხვითი სტრიქონია და რიცხვად ვერ გადაიქცევა.
