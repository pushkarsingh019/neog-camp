// solutions for set two -- functional programming

// solution one
const people = [
    { name: 'Raj', age: 28 },
    { name: 'Swapnil', age: 42 },
    { name: 'Anushka', age: 35 }
];

const filterNames = people => people.map(person => person.name);

const names = filterNames(people);

console.log(names); // Output: ['Raj', 'Swapnil', 'Anushka']



// solution Two
const numbers = [1, 2, 3, 4];
const multiplyByFive = numbers => numbers.map(number => number * 5);
console.log(multiplyByFive(numbers)); // Output: [5, 10, 15, 20]

// solution three
const employeeData = [
	{name: "ram", dept: "marketer"}, 
	{name: "Radha", dept: "SDE"},
	{name: "shyam", dept: "finance professional"},
]

const greetEmployee = employees => employees.map(employee => `Hi ${employee.name} we are glad to have you as a ${employee.dept}`)

greetEmployeeMessages = greetEmployee(employeeData);

console.log(greetEmployeeMessages);
// Output: ['Hi ram we are glad to have you as a marketing', 'Hi Radha we are glad to have you as a SDE', 'Hi shyam we are glad to have you as a finance professional']



// solution four
const books = [
    { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
    { title: 'To Kill a Mockingbird', author: 'Harper Lee' },
    { title: '1984', author: 'George Orwell' },
    { title: 'Pride and Prejudice', author: 'Jane Austen' },
];

const getBookTitles = books => books.map(book => book.title);

const titles = getBookTitles(books);
console.log(titles); // Output: ['The Great Gatsby', 'To Kill a Mockingbird', '1984', 'Pride and Prejudice']



// solution five
const studentName = ["Ram", "Anjali", "Arpit", "Bhanu Kumar", "Jaya", "Ankit", "shayam"];

const getNamesStartingWithA = students => students.filter(student => student.charAt(0) === 'A' || student.charAt(0) === "a")

const studentNames = getNamesStartingWithA(studentName);

console.log(studentNames);
// Output: ["Anjali", "Arpit", "Ankit"]



// solution six
const productData = [
    {prodName: "Dairy Milk", price: 10},
    {prodName: "Dairy Milk Silk", price: 70},
    {prodName: "Five Star", price: 20},
    {prodName: "Mars", price: 50}
];

const getProducts = (productData, priceFilter) => productData.filter(product => product.price > priceFilter);

console.log(getProducts(productData, 40))
// Output: [{prodName: 'Dairy Milk Silk', price: 70}, {prodName: 'Mars', price: 50}]



// solution seven
const numbersOne = [1, 2, 3, 21, 14, 7];
const isDivisibleBy7 = numbers => numbers.find(number => number % 7 === 0 );
console.log(isDivisibleBy7(numbersOne));
// Output: 21



// solution eight
const namesOne = ["Mohan", "Anjali", "Geetanjali", "Ankit", "Bhanu Kumar", "Ramakrishnan",  "shayam"];
const isNamesGreaterThan8 = names => names.find(name => name.length > 8);
console.log(isNamesGreaterThan8(namesOne));
// Output: "Geetanjali"



// solution nine
const students = [
    { name: "John", grade: "B" },
    { name: "Mary", grade: "A" },
    { name: "Sam", grade: "C" },
    { name: "Sarah", grade: "A" },
];

const findStudentWithGradeA = students => students.find(student => student.grade === "A")
const studentWithGradeA = findStudentWithGradeA(students);
console.log(studentWithGradeA); // Output: { name: "Mary", grade: "A" }



// solution ten
const studentsOne = [
    { name: "John", grade: "B", scholarship: false },
    { name: "Mary", grade: "B", scholarship: true },
    { name: "Sam", grade: "A", scholarship: false },
    { name: "Sarah", grade: "A", scholarship: true },
];

const findStudent = students => students.find(student => student.grade === "A" || student.scholarship)

const student = findStudent(studentsOne);
console.log(student); // Output: { name: "Mary", grade: "B", scholarship: true }




// solution eleven
const studentsTwo = [
    { name: "John", grade: "B", scholarship: false },
    { name: "Mary", grade: "A", scholarship: true },
    { name: "Sam", grade: "A", scholarship: false },
    { name: "Sarah", grade: "B", scholarship: true },
];

const findStudentOne = students => students.find(student => student.grade === "B" &&  student.scholarship)

const studentOutput = findStudentOne(studentsTwo);
console.log(studentOutput); // Output: { name: "Sarah", grade: "B", scholarship: true }



// solution twelve
const bollywoodMovies = [
    { title: 'Sholay', director: 'Ramesh Sippy', year: 1975, rating: 8.2 },
    { title: 'Amar Akbar Anthony', director: 'Manmohan Desai', year: 1977, rating: 7.6 },
    { title: 'Namak Halaal', director: 'Prakash Mehra', year: 1982, rating: 7.4 },
    { title: 'Mr. India', director: 'Shekhar Kapur', year: 1987, rating: 7.8 },
    { title: 'Qayamat Se Qayamat Tak', director: 'Mansoor Khan', year: 1988, rating: 7.6 },
    { title: 'Parinda', director: 'Vidhu Vinod Chopra', year: 1989, rating: 8.1 },
    { title: 'Dil', director: 'Indra Kumar', year: 1990, rating: 7.8 }
];

const getBestOldBollywoodMovies = movies => movies.filter(movie => movie.year < 1990 && movie.rating > 8.0).map(movie => movie.title);

const bestOldMovies = getBestOldBollywoodMovies(bollywoodMovies);
console.log(bestOldMovies); // Output: ['Sholay', 'Parinda']





















// // solution 12th
// const bollywoodMovies = [
//     { title: 'Sholay', director: 'Ramesh Sippy', year: 1975, rating: 8.2 },
//     { title: 'Amar Akbar Anthony', director: 'Manmohan Desai', year: 1977, rating: 7.6 },
//     { title: 'Namak Halaal', director: 'Prakash Mehra', year: 1982, rating: 7.4 },
//     { title: 'Mr. India', director: 'Shekhar Kapur', year: 1987, rating: 7.8 },
//     { title: 'Qayamat Se Qayamat Tak', director: 'Mansoor Khan', year: 1988, rating: 7.6 },
//     { title: 'Parinda', director: 'Vidhu Vinod Chopra', year: 1989, rating: 8.1 },
//     { title: 'Dil', director: 'Indra Kumar', year: 1990, rating: 7.8 }
// ];


// const bestOldMovies = getBestOldBollywoodMovies(bollywoodMovies);
// console.log(bestOldMovies); // Output: ['Sholay', 'Parinda']