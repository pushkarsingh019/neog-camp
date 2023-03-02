// solutions for set four

// question 1
const getMaxElement = arr => {
    let maxElement = arr[0];
    arr.forEach((element, index) => element > maxElement ? maxElement = arr[index] : "");

    return maxElement;
};

let array = [4,78,8,3,6,0,12,34]
console.log(getMaxElement(array)) // 78

// question 2
const calculateAverage = array => {
    let sum = 0;
    let average;

    array.forEach(number => sum = sum + number);
    average = sum / array.length;

    return average;
};

console.log(calculateAverage([1, 2, 3, 4, 5]));


// question 3
const convertEvenToOdd = array => {
    array.forEach((number, index) => number % 2 === 0 ? array[index] = array[index] + 1  : "");

    return array;
};

var numArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
console.log(convertEvenToOdd(numArr));


// question four
const filterWords = array => array.filter(word => word.length > 5);
var words = ["eat", "sleep", "code", "repeat", "neog", "community"];
console.log(filterWords(words)) // ["repeat", "community"]


// question 5
const capitalizeWords = array => array.map(word => word.toUpperCase());
console.log(capitalizeWords(["eat", "sleep", "code", "repeat"]));

// question 6
const getValues = (array, propertyName) => array.map(element => element[propertyName])

console.log(
    getValues(
      [
        { name: "John", age: 21 },
        { name: "Mary", age: 22 },
        { name: "Peter", age: 23 },
      ],
      "name"
    )
  ); // ["John", "Mary", "Peter"]


// question 7
const podAndTeamAllocation = userDetails => {return {...userDetails, teamId : Math.ceil(Math.random() * 1000000)}};
const userData = { firstName : "John", lastName: "Dee" }
console.log(podAndTeamAllocation(userData))
// {firstName: 'John', lastName: 'Dee', teamId: 667543}

// question 8
const checkForTeam = userDetails => userDetails.team ? userDetails : {...userDetails, team : 'A'}

console.log(checkForTeam({firstName: 'Penn', lastName: 'Ma'}))
// {firstName: 'Penn', lastName: 'Ma', team: A}

console.log(checkForTeam({firstName: 'John', lastName: 'Dee', team: 'B'}))
// {firstName: 'John', lastName: 'Dee', team: B}

console.log(checkForTeam({firstName: 'Priya', lastName: 'Raj'}))
// {firstName: 'Priya', lastName: 'Raj', team: A}

// question 9
const book = {
    title: 'JavaScript: The Definitive Guide',
    authors: [{name: 'David Flanagan', age: 49 }, { name: 'Yukihiro Matsumoto', age: 57 }],
    publisher: {name: 'O\'Reilly Media', location: 'CA'}
};

const {title, authors : [{name : author1}, {name : author2}], publisher : {name : publisherName}} = book;

console.log(title); // JavaScript: The Definitive Guide
console.log(author1); // David Flanagan 
console.log(author2); // Yukihiro Matsumoto
console.log(publisherName); // O'Reilly Media


// question 10

// with forEach
// const sumOfAges = array => {
//     let sum = 0;
//     array.forEach(person => sum = sum + person.age);
//     return sum;
// };

const sumOfAges = array => array.reduce((sum, person) => sum + person.age, 0);

var personArray = [
	{
		name: "Jay",
		age: 60
	},
	{
		name: "Gloria",
		age: 36
	},
	{
		name: "Manny",
		age: 16
	},
	{
		name: "Joe",
		age: 9
	}
];

console.log(sumOfAges(personArray)); // 121



