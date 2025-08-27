"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// String
// Number
// Boolean
// Null
// Undefined
// Bigint
// Symbol
// Object
let firstName = 'Tom';
let age = 28;
let info = `Имя ${firstName}    Возраст: ${age}`;
console.log(info); // Имя Tom    Возраст: 28
let someValue = 'this is a string long 24';
let strLength = someValue.length;
console.log(strLength);
let someValue2 = 'this is a string';
let strLength2 = someValue2.length;
console.log(strLength2);
//Получение экземпляра дочернего класса из родительского класса
// Родительский класс
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    makeSound() {
        console.log('Some generic animal sound');
    }
}
// Дочерний класс
class Dog extends Animal {
    breed;
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }
    // Переопределение метода родителя
    makeSound() {
        console.log('Woof! Woof!');
    }
    // Уникальный метод дочернего класса
    fetch() {
        console.log(`${this.name} is fetching the ball!`);
    }
}
// Другой дочерний класс
class Cat extends Animal {
    purr() {
        console.log('Purr...');
    }
}
let myDog = new Dog('Rex', 'German Shepherd');
let myAnimal = myDog; // UPCAST: Тип Dog автоматически приводится к типу Animal. Это безопасно.
myAnimal.makeSound();
//myAnimal.fetch(); ошибка так как вижла видит это как тип  данных Анимал
myDog.makeSound();
console.log(myDog);
console.log(myAnimal);
let someVar = 'hello';
console.log(`Type of someVar (${someVar}) is ` + typeof someVar); // сейчас someVar - это string
someVar = 20;
console.log(someVar); // сейчас someVar - это number
//# sourceMappingURL=TypesCasting.js.map