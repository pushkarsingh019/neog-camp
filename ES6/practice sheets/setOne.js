// the solution for ES6, practice set one

// first problem
const isEligibleToVote = age =>  age >= 18 ? "Eligible to vote" : "Not eligible to vote";

console.log(isEligibleToVote(20)) // Eligible to vote
console.log(isEligibleToVote(18)) // Eligible to vote
console.log(isEligibleToVote(17)) // Not eligible to vote

// 2nd problem
const isGreater = (firstNumber, secondNumber) => {
    return firstNumber > secondNumber ? `${firstNumber} is greater than ${secondNumber}` : secondNumber > firstNumber ? `${secondNumber} is greater than ${firstNumber}` : `${firstNumber} and ${secondNumber} are equal`;
};

console.log(isGreater(2, 5)) // 5 is greater than 2
console.log(isGreater(10, 5)) // 10 is greater than 5

// 3rd problem
const checkNum = number => {
    return number >= 0 ? "Positive Number" : "Negative Number";
};

console.log(checkNum(9)) // Positive Number
console.log(checkNum(-8)) // Negative Number
console.log(checkNum(22)) // Positive Number

// 4th problem
const isEvenOdd = number => {
    return number % 2 === 0 ? "Even Number" : "Odd Number";
};

console.log(isEvenOdd(5)) // Odd Number
console.log(isEvenOdd(8)) // Even Number
console.log(isEvenOdd(10)) // Even Number

// 5th problem
const checkForAlphabetA = string => {
    return string.includes('a') || string.includes("A") ? "Includes a" : "Does not include a";
};
// can return more case sensitive result
console.log(checkForAlphabetA("Tanay")) // Includes a
console.log(checkForAlphabetA("Jeep")) // Does not include a
console.log(checkForAlphabetA("Jane")) // Includes a

// 6th problem
const checkLength = string => {
    return string.length < 5 ? "less than 5 characters" : string.length > 5 ? "more than 5 characters" : "exactly 5 characters";
};

console.log(checkLength("Programming")) // more than 5 characters
console.log(checkLength("Jeep")) // less than 5 characters

// 7th problem
const isBetweenOneAndTen = number => {
    return number > 1 && number < 10 ? true : false;
};

console.log(isBetweenOneAndTen(5)); // true
console.log(isBetweenOneAndTen(11)); // false

// 8th problem
const isHelloPresent = stringToCheck => {
    return stringToCheck.includes("hello") || stringToCheck.includes("Hello") ? true : false;
};

console.log(isHelloPresent("Hello World")) // true
console.log(isHelloPresent("World")) // false

// 9th Problem

const isMultipleOfThree = number => {
    return number % 3 === 0 ? true : false;
};

console.log(isMultipleOfThree(5)); // false
console.log(isMultipleOfThree(9)); // true

// 10th Problem
const multiplyByTen = number => number*10;
console.log(multiplyByTen(20)) // 200
console.log(multiplyByTen(40)) // 400

// 11th problem
const product = {
    title: "iPhone",
    price: 5999,
    description: "The iPhone is a smartphone developed by Apple"
};

const {title, price, description} = product;

console.log(title); // iPhone
console.log(price); // 5999
console.log(description); // The iPhone is a smartphone developed by Apple

// 12th problem

const book = {
    title : "Build",
    author : "Tony Fadell",
    pages : 300
};

const getBookDetails = book => {
    return book.pages > 100 ? true : false
};

console.log(getBookDetails(book)) // logs 'true' if the pages are above 100, logs 'false' if the pages are 100 or below

// 13th problem

const person = {
    name : "Amit",
    age : 25,
    occupation : "Software Engineer"
};

const changeOccupation = (person, newOccupation) => {
    person.occupation =  newOccupation;
};

console.log(person); // logs { name: 'Amit', age: 25, occupation: 'Software Engineer' } to the console
changeOccupation(person, 'Product Manager');
console.log(person); // logs { name: 'Amit', age: 25, occupation: 'Product Manager' } to the console

// 14th problem
const numbers = [1, 2, 3];
const [a,b,c] = numbers;

console.log(a); // logs 1 to the console
console.log(b); // logs 2 to the console
console.log(c); // logs 3 to the console

// 15th problem
const defaultParamsFunc = (a,b,c=4) => a*b*c;

console.log(defaultParamsFunc(3, 1)); // 12
console.log(defaultParamsFunc(3, 10)); // 120