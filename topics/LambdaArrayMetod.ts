function greet(name: string): string {
  return 'Hello, ' + name;
}
console.log(greet('Alice')); // Hello, Alice

///
const greetArrayM = (name: string): string => {
  return 'Hello, ' + name;
};
console.log(greetArrayM('Alice with Array Metod')); // Hello, Alice

const greetShort = (name: string): string => 'Hello, ' + name;
console.log(greetShort('Alice short ar')); // Hello, Alice
