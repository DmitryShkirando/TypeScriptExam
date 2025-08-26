// /////////////////                                                    MAP
// const numbers = [1, 2, 3, 4, 5];
// const squaredNumbers = [];

// for (let i = 0; i < numbers.length; i++) {
//   const squared = numbers[i] * numbers[i];
//   squaredNumbers.push(squared);
// }
// console.log(squaredNumbers); // [1, 4, 9, 16, 25]

// // using MAP
// const numbersMap = [1, 2, 3, 4, 5];
// const squaredNumbersMap = numbers.map((num: number) => num * num);

// console.log(numbersMap); // [1, 4, 9, 16, 25] - не меняет исходный массив
// console.log(squaredNumbersMap); // [1, 4, 9, 16, 25]

/////////////                                                          FILTER
// const numbers = [1, 2, 3, 4, 5, 6];
// const evenNumbers = [];

// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] % 2 === 0) {
//     evenNumbers.push(numbers[i]);
//   }
// }

// console.log(evenNumbers); // [2, 4, 6]

// const numbersFilter = [1, 2, 3, 4, 5, 6];
// const evenNumbersFilter = numbersFilter.filter((num: number) => num % 2 === 0);

// console.log(evenNumbersFilter); // [2, 4, 6]

////////////////////////////////////                                       REDUCE
// const numbers = [1, 2, 3, 4, 5];
// let sum = 0;

// for (let i = 0; i < numbers.length; i++) {
//   sum += numbers[i];
// }

// console.log(sum); // 15

// const numbersRed = [1, 2, 3, 4, 5, 6];
// const sumRed = numbersRed.reduce((accumulator: number, currentNum: number) => {
//   return accumulator + currentNum;
// }, 0); // 0 - начальное значение аккумулятора

// console.log(sumRed); // 15

////////////////////////////////////                                       REDUCEright
// //Назначение: Работает так же, как reduce(), но проходит массив справа налево (с конца к началу). Полезен для операций, где порядок имеет значение.
// //Задача: Развернуть строку (это классический учебный пример).
// const str = 'Hello';
// let reversed = '';

// // Идем с конца строки к началу
// for (let i = str.length - 1; i >= 0; i--) {
//   reversed += str[i];
// }

// console.log(reversed); // "olleH"

// const strRed = 'Hello again';
// // split('') разбивает строку на массив симвоволов: ['H', 'e', 'l', 'l', 'o']
// const reversedRed = strRed.split('').reduceRight((accumulator: string, currentChar: string) => {
//   return accumulator + currentChar;
// }, ''); // Начальное значение - пустая строка

// console.log(reversedRed); // "olleH"

////////////////////////////////////                                     sort
// const numbers = [40, 100, 1, 5, 25];
// const sortedCorrectly = numbers.sort((a: number, b: number) => a - b); //sort менят исходный массив
// console.log(sortedCorrectly);
// console.log(numbers);

////////////////////////////////////                                     find
/////: Возвращает первый элемент массива,
// interface User {
//   name: string;
//   age: number;
// }

// const users: User[] = [
//   { name: 'Alice', age: 25 },
//   { name: 'Bob', age: 35 },
//   { name: 'Charlie', age: 30 },
//   { name: 'Diana', age: 40 },
// ];

// const foundUser = users.find((user: User) => user.age > 30);

// console.log(foundUser); // { name: "Bob", age: 35 }

////////////////////////////////////                                     every
interface User {
  name: string;
  age: number;
}
const users: User[] = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 17 },
  { name: 'Charlie', age: 30 },
];

const allAdult = users.every((user: User) => user.age >= 18);

console.log(allAdult); // false
