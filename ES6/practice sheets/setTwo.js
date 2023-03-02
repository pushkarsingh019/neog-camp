// the solutions for the practice set two

// probem 1
const newPerson = {
    name : "Tanay",
    age : 30
};

newPerson.age = 35;

console.log(newPerson.age);

// problem 2
const isSportsCar = car => car.horsepower >= 300 ? true : false;

const car1 = { make: 'Porsche', model: '911', horsepower: 450 };
const car2 = { make: 'Toyota', model: 'Camry', horsepower: 200 };
console.log(isSportsCar(car1)); // true
console.log(isSportsCar(car2)); // false


// problem 3
const isEligible = (person, number) => person.age + number > 21 ? true : false;
const person1 = { name: 'Ajay', age: 20 };
console.log(isEligible(person1, 1)); // false
console.log(isEligible(person1, 2)); // true


// problem 4
const getViews = site => site.views > 1000 ? true : false;

const blog1 = {title: 'How to Learn JavaScript', author: 'John Doe', views: 1430};
const blog2 = {title: '10 Reasons to Start a Blog', author: 'Jane Smith', views: 500};
console.log(getViews(blog1)); // true
console.log(getViews(blog2)); // false

// problem 5
let a = 1;
let b = 2;
[b,a] = [a,b];

console.log(a) // 2
console.log(b) // 1

// problem 6
const add = (a = 30, b = 0) => a+b;
console.log(add(2,3))

// problem 7
const combineObjects = (objectOne, objectTwo) => ({...objectOne, ...objectTwo});

const obj1 = {a: 1, b: 2};
const obj2 = {c: 3, d: 4};
const combinedObj = combineObjects(obj1, obj2);
console.log(combinedObj);


// problem 8
const person = {
    name: 'John Doe',
    address: {
      city: 'New York',
      state: 'NY',
    },
  };

const getData = ({name, address : {city}}) => {
    console.log(name);
    console.log(city);
};

getData(person);

// problem 9
const stringToUpperCase = string => string.toUpperCase();
console.log(stringToUpperCase("hello")); // "HELLO"

// problem 10
const concatenateStrings = (string1, string2) => string1 + string2;
console.log(concatenateStrings("hello", "world")); // "helloworld"

// problem 11
const lastElement = array => array[array.length - 1];
console.log(lastElement([1, 2, 3, 4, 5])); // 5

// problem 12
const firstElement = array => array[0];
console.log(firstElement([1,2, 3, 4, 5])); // 1

// problem 13
const sumFirstElement = ([firstElement], num) => firstElement + num;
console.log(sumFirstElement([1, 2, 3], 5)); // 6

// problem 14
const sumFirstAndLast = array => array[0] + array[array.length - 1];
console.log(sumFirstAndLast([1, 2, 3, 4, 8])); // 9

// problem 15
const personInfo = ({name, age}) => `${name} is ${age} years old`;
const personOne = { name: 'John', age: 25, occupation: 'Software Engineer' }
const personTwo = { name: 'Jane', age: 45, occupation: 'Data Analyst' }
console.log(personInfo(personOne)) // Expected output: "John is 25 years old."
console.log(personInfo(personTwo)) // Expected output: "Jane is 45 years old."