// solutions for set three of functional programming

// question one
const cars = [
    { make: "Toyota", model: "Corolla", year: 2010 },
    { make: "Honda", model: "Civic", year: 2012 },
    { make: "Toyota", model: "Camry", year: 2015 },
    { make: "Ford", model: "Mustang", year: 2018 },
];

const findToyotaCar = cars => cars.find(car => car.make === "Toyota" && car.year > 2010)

const toyotaCar = findToyotaCar(cars);
console.log(toyotaCar); // Output: { make: "Toyota", model: "Camry", year: 2015 }


// question two
const carsOne = [
    { make: "Toyota", model: "Corolla", year: 2010 },
    { make: "Honda", model: "Civic", year: 2012 },
    { make: "Toyota", model: "Camry", year: 2015 },
    { make: "Ford", model: "Mustang", year: 2018 },
];

const getCarDetails = cars => cars.filter(({year}) => year > 2012);

const getCars = getCarDetails(carsOne);
console.log(getCars);
  // Output: [{ make: "Toyota", model: "Camry", year: 2015 }, { make: "Ford", model: "Mustang", year: 2018 }]


// question three
const products = [
    { name: "Toothbrush", price: 29, category: "health" },
    { name: "Coffee Maker", price: 99, category: "home" },
      { name: "iPad", price: 799, category: "electronics" },
    { name: "Smartwatch", price: 199, category: "electronics" },
];

const findElectronicsProduct = products => products.find(product => product.category === "electronics");

const electronicsProduct = findElectronicsProduct(products);
console.log(electronicsProduct); 
  // Output: { name: "iPad", price: 799, category: "electronics" }


// question four
const getAllElectronicProducts = products => products.filter(({category}) => category === "electronics");

const electronicProducts = getAllElectronicProducts(products);
console.log(electronicProducts);


// question five
const students = [
    { name: "Alice", age: 16, grade: 90 },
    { name: "Bob", age: 17, grade: 80 },
    { name: "Charlie", age: 15, grade: 95 },
    { name: "David", age: 16, grade: 85 },
];

const filterStudentsByGrade = (students, filterGrade) => students.filter(({grade}) => grade > filterGrade);

const highGradeStudents = filterStudentsByGrade(students, 85);
console.log(highGradeStudents); 



// question six
const books = [
    { title: "The Lord of the Rings", author: "J.R.R. Tolkien", pageCount: 1178 },
    { title: "To Kill a Mockingbird", author: "Harper Lee", pageCount: 281 },
    { title: "The Hitchhiker's Guide to the Galaxy", author: "Douglas Adams", pageCount: 193 },
    { title: "The Name of the Wind", author: "Patrick Rothfuss", pageCount: 662 },
];

const findBookWithMoreThan500Pages = books => books.find(({pageCount}) => pageCount > 500);

const bookWithMoreThan500Pages = findBookWithMoreThan500Pages(books);
console.log(bookWithMoreThan500Pages);


// question seven
const customers = [
    { name: 'John', age: 25, gender: 'Male' },
    { name: 'Jane', age: 30, gender: 'Female' },
    { name: 'Bob', age: 40, gender: 'Male' },
    { name: 'Alice', age: 35, gender: 'Female' },
];

const getMaleCustomers = customers => customers.filter(customer => customer.gender === "Male");

const maleCustomers = getMaleCustomers(customers);
console.log(maleCustomers);


// question eight
const games = [
    {title: "The Witcher 3: Wild Hunt", developer: "CD Projekt Red", genre: "RPG"},
    {title: "Grand Theft Auto V", developer: "Rockstar North", genre: "Action"},
    {title: "Portal 2", developer: "Valve Corporation", genre: "Puzzle"},
    {title: "The Legend of Zelda: Breath of the Wild", developer: "Nintendo", genre: "Adventure"}
];

const filterByGenre = (games, requiredGenre) => games.filter(game => game.genre === requiredGenre);

const filteredGames = filterByGenre(games, "RPG");
console.log(filteredGames);


// question nine
const getCarModel = cars => cars.filter(car => car.year > 2012).map(car => car.model);
const carModels = getCarModel(cars);
console.log(carModels);


// question 10
const getTitlesWithMoreThan700Pages = books => books.filter(book => book.pageCount > 700).map(book => book.title);

const booksWithMoreThan700Pages = getTitlesWithMoreThan700Pages(books);
console.log(booksWithMoreThan700Pages);


// question 11
const numbers = [12, 23, 4, 2, 11, 21] 
const sumOfEvenNumbers = numbers => numbers.reduce((sum, number) => number % 2 === 0 ? sum + number : sum);
console.log(sumOfEvenNumbers(numbers))

// question 12
const studentsOne = [
    { name: 'John', score: 80 },
    { name: 'Jane', score: 90 },
    { name: 'Bob', score: 75 },
    { name: 'Alice', score: 85 },
];
const getAverageScore = students => students.reduce((sum, student) => sum + student.score, 0) / students.length;
console.log(getAverageScore(studentsOne));


// question 13
const productsOne = [
    { name: 'Shirt', price: 20, quantity: 2 },
    { name: 'Pants', price: 30, quantity: 1 },
    { name: 'Shoes', price: 50, quantity: 1 },
    { name: 'Hat', price: 10, quantity: 3 },
];
const getTotalCost = products => products.reduce((cost, {price, quantity}) => cost + (price * quantity), 0)
console.log(getTotalCost(productsOne));



// question 14
const strings = ['Hello', ' ', 'world', '!'];
const concatenateStrings = strings => strings.reduce((combinedString, string) => combinedString + string, "");
console.log(concatenateStrings(strings));


// question 15
const numbersOne = [10, 5, 8, 3, 6];
const getMinimumNumber = numbers => numbers.reduce((min, currentNumber) => currentNumber < min ? min = currentNumber : min)
console.log(getMinimumNumber(numbersOne));