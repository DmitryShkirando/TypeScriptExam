// String
// Number
// Boolean
// Null
// Undefined
// Bigint
// Symbol
// Object
let firstName: string = 'Tom';
let age: number = 28;
let info: string = `Имя ${firstName}    Возраст: ${age}`;
console.log(info); // Имя Tom    Возраст: 28

let someValue: any = 'this is a string long 24';
let strLength: number = (<string>someValue).length;

console.log(strLength);

let someValue2: any = 'this is a string';
let strLength2: number = (someValue2 as string).length;

console.log(strLength2);

//Получение экземпляра дочернего класса из родительского класса
// Родительский класс
class Animal {
  constructor(public name: string) {}

  public makeSound(): void {
    console.log('Some generic animal sound');
  }
}

// Дочерний класс
class Dog extends Animal {
  constructor(name: string, public breed: string) {
    super(name);
  }

  // Переопределение метода родителя
  public makeSound(): void {
    console.log('Woof! Woof!');
  }

  // Уникальный метод дочернего класса
  public fetch(): void {
    console.log(`${this.name} is fetching the ball!`);
  }
}

// Другой дочерний класс
class Cat extends Animal {
  purr(): void {
    console.log('Purr...');
  }
}

let myDog: Dog = new Dog('Rex', 'German Shepherd');
let myAnimal: Animal = myDog; // UPCAST: Тип Dog автоматически приводится к типу Animal. Это безопасно.
myAnimal.makeSound();
//myAnimal.fetch(); ошибка так как вижла видит это как тип  данных Анимал
myDog.makeSound();
console.log(myDog);
console.log(myAnimal);

let someVar: any = 'hello';
console.log(`Type of someVar (${someVar}) is ` + typeof someVar); // сейчас someVar - это string
someVar = 20;
console.log(someVar); // сейчас someVar - это number
