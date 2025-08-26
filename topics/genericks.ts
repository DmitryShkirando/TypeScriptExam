console.log('gener');

interface User {
  name: string;
}

interface Message {
  text: string;
}

function identity<T>(arg: T): T {
  return arg;
}

const a1: string = 'dsds';
const b1: number = 2;

const r1 = identity(a1);
const r2 = identity(b1);

console.log(r1);
console.log(r2);
