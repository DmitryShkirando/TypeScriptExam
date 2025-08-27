"use strict";
// /////////////////                                                    MAP
// const numbers = [1, 2, 3, 4, 5];
// const squaredNumbers = [];
Object.defineProperty(exports, "__esModule", { value: true });
const users = [
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 17 },
    { name: 'Charlie', age: 30 },
];
const allAdult = users.every((user) => user.age >= 18);
console.log(allAdult); // false
//# sourceMappingURL=ReplacingLoops.js.map