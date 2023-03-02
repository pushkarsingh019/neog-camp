// solutions for practice set three

// problem 1
const formatArray = array => `The array has ${array.length} items, and the first item is ${array[0]}, and the last item is ${array[array.length - 1]}.`;

const items = ['apple', 'banana', 'orange'];
const message = formatArray(items);
console.log(message);
// The array has 3 items, and the first item is "apple", and the last item is "orange".


// problem 2
const formatProduct = ({name, price, inStock}) => `${name} costs INR ${price} and is ${inStock ? 'in stock' : 'not in stock'}`

const product = {
    name: 'Socks',
    price: 249,
    inStock: true,
  };

const msg = formatProduct(product);
console.log(msg);
// Socks costs INR 249 and is in stock.



// problem 3
const findPerson = (array, name) => {
    let personToFind;
    array.forEach((person) => {
        personToFind = person.name === name ? person : null;
    });
    return personToFind;
};
// can use the find method, if we can return undefined instead of null.
console.log(findPerson([{ name: 'Amay', age: 25 }, { name: 'Akhil', age: 25 }], "fneufnb"));


// problem 4
const pickFirstAndSecond = ([first, second]) => ({first, second})
console.log(pickFirstAndSecond(["orange", "banana", "apple"]))
console.log(pickFirstAndSecond(["red", "blue", "green"]));

// problem 5
const startsWithA = string => string.charAt(0) === 'A' ? true : false;

console.log(startsWithA("Akshita"))
console.log(startsWithA("Jeena"))

// problem 6
const printFirstCharacter = ([firstCaracter]) => firstCaracter;
console.log(printFirstCharacter([1, 2, 3, 5, 8])); // 1

// problem 7
const printLastFive = array => array.slice(array.length - 5);
console.log(printLastFive([0, 1, 1, 2, 3, 5, 8, 9, 10]));

// problem 8
const printSecondCharacter = ([,num]) => num*20;
console.log(printSecondCharacter([1, 2, 3, 5, 8])) //40

// problem 9
const sayHello = ([,name]) => `Hello ${name}`;
console.log(sayHello(["Akshay", "Sweta", "Prerana", "Vinay"])) // Hello Sweta
console.log(sayHello(["Kanika", "Rakesh", "Prerana", "Puja"])); //Hello Rakesh

// problem 10
const sumOfEvenIndices = array => {
    sum = 0;
    array.map((num, index) => index % 2 === 0 ? sum = sum + num : "");
    return sum;
};
console.log(sumOfEvenIndices([2, 4, 3, 7, 1, 5])) // 6
console.log(sumOfEvenIndices([12, 14, 3, 27, 15, 25])) // 30

// problem 11
const sumFirstTwoElements = ([first, second]) => first + second;
console.log(sumFirstTwoElements([10, 4, 3, 7, 1, 5])) // 14
console.log(sumFirstTwoElements([12, 14, 3, 27, 15])) // 26

// problem 12
const printMultipleOfFive = array => array.find(num => num % 5 === 0);
console.log(printMultipleOfFive([7, 4, 10, 7, 5, 3])) // 10
console.log(printMultipleOfFive([7, 5, 10, 7, 15, 3])) // 5

// problem 13
const getAddress = ({postalCode, city}) => ({postalCode, city});
const userData = {
    name: 'Jane Doy',
    postalCode: '12134',
    city: 'Germany',
}
console.log(getAddress(userData));  // { postalCode: '12134', city: 'Germany' }

// problem 14
const printData = ({name, country}) => `${name} lives in ${country}.`;

const userData1 = {
    name: 'Gaurav',
    postalCode: '12134',
    country: 'Japan',
}
console.log(printData(userData1)); // Gaurav lives in Japan
const userData2 = {
    name: 'Pritam',
    postalCode: '560223',
    country: 'India',
}
console.log(printData(userData2)); // Pritam lives in India

// problem 15
const printProductDetails = ({name, specification : {capacity, size}}) => `${name} which is of ${size}, has a capacity of ${capacity}.`;

const techProduct = {
    name: "Apple MacBook Air 2020",
      specification: {
          capacity: "256GB",
        size: "13.3 Inch"
      },
    price: 82900
}

console.log(printProductDetails(techProduct)); // Apple MacBook Air 2020 which is of 13.3 Inch, has a capacity of 256GB.
