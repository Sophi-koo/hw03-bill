// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;

// თითოეული მეგობრის მთელი წილის გამოთვლა
const eachShare = (bill - leftover) / friends;

// კი/არა (Boolean) შემოწმებები
const isEvenSplit = leftover === 0;
const isFriendsEven = friends % 2 === 0;
const canPay = wallet >= eachShare && bill > 0;

// შედეგების დაბეჭდვა
console.log(`მთლიანი ანგარიში: ${bill} ₾`);
console.log(`მეგობრების რაოდენობა: ${friends}`);
console.log(`თითოეულის მთელი წილი: ${eachShare} ₾`);
console.log(`ნაშთი: ${leftover} ₾`);
console.log(`იყოფა ნაშთის გარეშე? ${isEvenSplit}`);
console.log(`მეგობრების რაოდენობა ლუწია? ${isFriendsEven}`);
console.log(`საფულეში საკმარისი თანხაა და ანგარიში 0-ზე მეტია? ${canPay}`);

// დაბეჭდავს NaN-ს (Not a Number), რადგან სიტყვა "ten" არ შეიცავს ციფრებს და JavaScript ვერ აქცევს მას რიცხვად.
console.log(Number("ten"));