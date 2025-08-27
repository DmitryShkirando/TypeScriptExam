// node .\javascript\NewFile.js      -команда для запуска скрипта в терминале, файлы FS работаю только с node (не работает в браузере)

'use strict';
console.log('fds');

import * as fs from 'fs';

// Запись в файл
fs.writeFileSync(
  'example.txt',
  'Hello, TypeScklmlkjlkjlkjlript bich! этот текст будет перезаписан',
);
fs.writeFileSync('example.txt', 'Helllo bich!');
fs.appendFileSync('example.txt', ' again!');
// Чтение файла
const content = fs.readFileSync('example.txt', 'utf-8');
console.log(content); // => Hello, TypeScript!

//fileApp();
// async function fileApp() {
//   await fs.appendFile('example.txt', '\nHellloooooooooooo bich!', 'utf-8', (err) => {});
//   await fs.appendFile('example.txt', '\nHelllllllllllllllo bich!', 'utf-8', (err) => {});
//   console.log('ok');
// }
