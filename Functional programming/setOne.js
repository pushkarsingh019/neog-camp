// solutions for the practice set one -- functional programming

// Solution One
const incrementNumbers = numbers => numbers.map(number => number + 3);
const numbers = [1, 2, 3, 4, 5];
console.log(incrementNumbers(numbers)); // Output: [4, 5, 6, 7, 8]

// solution two
const capitalizeArray = strings => strings.map(string => string.toUpperCase());
const myArray = ['apple', 'banana', 'cherry'];
console.log(capitalizeArray(myArray)); // Output: ["APPLE", "BANANA", "CHERRY"]

// solution three
const getAges = people => people.map(person => person.age);

const people = [
    { name: 'Ankit', age: 25 },
    { name: 'Vinit', age: 24 },
    { name: 'Shashi', age: 29 }
  ];
  const ages = getAges(people);
  console.log(ages); // Output: [25, 24, 29]

// solution four
const getProductNamesInLowerCase = products => products.map(product => product.name.toLowerCase());

const products = [
    { name: 'Lip Balm', stock: 100 },
    { name: 'PERFUME', stock: 400 },
    { name: 'Socks', stock: 200 }
];
console.log(getProductNamesInLowerCase(products)); // Output: ["lip balm", "perfume", "socks"]

// solution 5
const getCityNames = cities => cities.map(city => city.name);

const cities = [
    { name: 'New York', population: 8538000 },
    { name: 'Los Angeles', population: 3976000 },
    { name: 'Bangalore', population: 13608000 }
  ];

console.log(getCityNames(cities)); 
// Output: ["New York", "Los Angeles", "Bangalore"]


// solution 6
const filterLongStrings = strings => strings.filter(string => string.length > 5);
const fruits = ['apple', 'banana', 'cherry', 'watermelon', 'pineapple'];
console.log(filterLongStrings(fruits)); 
// Output: ["banana", "cherry", "watermelon", "pineapple"]


// solution 7
const isDivisibleBy3and5 = numbers => numbers.filter(number => number % 3 === 0 && number % 5 === 0);

const testNumbers = [1, 2, 30, 4, 15];
console.log(isDivisibleBy3and5(testNumbers));
// Output: [30, 15]



// solution 8
const filterByAge = people => people.filter(person => person.age > 30);

const peopleOne = [
  { name: 'Rahul', age: 25 },
  { name: 'Raj', age: 35 },
  { name: 'Vijay', age: 45 }
];

console.log(filterByAge(peopleOne)); 
// Output: [{ name: 'Raj', age: 35 }, { name: 'Vijay', age: 45 }]


// solution 9
const filterByScore = students => students.filter(student => student.score > 80);

const students = [
  { name: 'Aditya', score: 85 },
  { name: 'Bob', score: 75 },
  { name: 'Charlie', score: 90 }
];

console.log(filterByScore(students)); 
// Output: [{ name: 'Aditya', score: 85 }, { name: 'Charlie', score: 90 }]


// solution 10
const filterByCityAndAge = people => people.filter(person => person.city.toLowerCase() === "indore" && person.age > 70);

const peopleTwo = [
  { name: 'Ridhima', age: 75, city: 'Indore' },
  { name: 'Akshay', age: 60, city: 'Delhi' },
  { name: 'Udit', age: 80, city: 'Indore' },
	{ name: 'Venki', age: 80, city: 'Bangalore' }
];
const filteredPeople = filterByCityAndAge(peopleTwo);
console.log(filteredPeople); 
// Output: [{ name: 'Ridhima', age: 75, city: 'Indore' }, { name: 'Udit', age: 80, city: 'Indore' }]


// solution 11
const filterByGenre = books => books.filter(book => book.genre.toUpperCase() === "SCIENCE FICTION");

const books = [
  {title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams", genre: "Science Fiction"},
  {title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Fiction"},
  {title: "1984", author: "George Orwell", genre: "Science Fiction"},
  {title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance"}
];

const filteredBooks = filterByGenre(books, "Science Fiction");
console.log(filteredBooks);
// Output: [{title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams", genre: "Science Fiction"}, {title: "1984", author: "George Orwell", genre: "Science Fiction"}]


// solution 12
const filterBySalary = employees => employees.filter(employee => employee.salary > 22000 && employee.age > 25);

const employees = [
  {name: "Abhay", age: 25, salary: 20000},
  {name: "Joice", age: 30, salary: 35000},
  {name: "Reena", age: 35, salary: 15000},
  {name: "Jeena", age: 40, salary: 50000}
];

const filteredEmployees = filterBySalary(employees, 22000, 25);
console.log(filteredEmployees);
// Output: [{name: "Joice", age: 30, salary: 35000}, {name: "Jeena", age: 40, salary: 50000}]