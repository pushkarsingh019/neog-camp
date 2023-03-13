// set four -- functional programming

// question 1
const strings = ["apple", "banana", "cherry", "date", "blueberry"];
const totalLength = strings => strings.reduce((length, string) => length + string.length, 0);
console.log(totalLength(strings));


// question 2
const numbers = [1, 2, 3, 4, 5];
const sumSquares = numbers => numbers.reduce((sum, number) => sum + Math.pow(number, 2));
console.log(sumSquares(numbers));


// question 3
const items = [
    { name: "Item 1", price: 10 },
    { name: "Item 2", price: 20 },
    { name: "Item 3", price: 30 }
];
const totalValue = items => items.reduce((value, {price}) => value + price, 0);
console.log(totalValue(items));


// question four
const concatStrings = strings => strings.reduce((combinedString, string) => combinedString + string, "");
console.log(concatStrings(['this', 'is', 'fun'])); // Output: 'thisisfun'


// question five
const product = numbers => numbers.reduce((product, number) => product * number, 1)
console.log(product(numbers));
// Output: 120


// question six
const stringsOne = ["neogcamp", "Haule Haule", "code", "Batman", "Awesome"];
const longestString = strings => strings.reduce((max, currentString) => currentString.length > max ? max = currentString : max, strings[0].length);
console.log(longestString(stringsOne));


// question seven
const people = [
    {name: 'Jeena', age: 25},
    {name: 'Priya', age: 30},
    {name: 'Naina', age: 45}
];

const oldestPersonName = people => people.reduce((oldestPerson, currentPerson) => currentPerson.age > oldestPerson.age ? currentPerson : oldestPerson, people[0]).name;

console.log(oldestPersonName(people));


// question eight
const peopleOne = [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 },
    { name: 'Charlie', age: 35 },
    { name: 'David', age: 40 }
];
const getAverageAge = people => people.reduce((sum, currentPerson) => sum + currentPerson.age, 0) / people.length;
console.log(getAverageAge(peopleOne));
// Output: { averageAge: 32.5 }


// question nine
const products = [
    { name: "Bread", price: 10, quantity: 2 },
    { name: "Clips", price: 20, quantity: 5 },
    { name: "Knife", price: 30, quantity: 1 },
    { name: "Slipper", price: 40, quantity: 3 }
];

const findMostExpensiveProduct = products => products.reduce((mostExpensiveProduct, currentProduct) => currentProduct.price > mostExpensiveProduct.price ? currentProduct : mostExpensiveProduct, products[0])

console.log(findMostExpensiveProduct(products));
// { name: "Slipper", price: 40, quantity: 3 }



// // question ten

const fruits = ['apple', 'banana', 'banana', 'cherry', 'apple', 'apple', 'banana'];
const countStrings = strings => strings.reduce((stringObject, currentFruit) => {
    if(currentFruit in stringObject){
        stringObject[currentFruit] += 1
    }
    else {
        stringObject[currentFruit]  = 1
    }
    return stringObject
}, {});
console.log(countStrings(fruits));

