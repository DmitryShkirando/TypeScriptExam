"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log('Code war https://www.codewars.com/kata/5f70c883e10f9e0001c89673/javascript ');
// function changeBox(direction: 'L' | 'R', arr: number[]): number[] {
//   console.log('It is old array ' + arr);
//   const newArray = [...arr];
//   if (direction === 'R') {
//     newArray.sort((a, b) => a - b);
//   } else
//   newArray.sort((a, b) => b - a);
//   return newArray;
// }
////Next part
// const firstArr = changeBox('R', [3, 2, 1, 2]);
// console.log(firstArr);
// const secondArr = changeBox('L', [3, 2, 1, 2]);
// console.log(secondArr);
// const array1: number[] = [2, 6, 32, 434, 1, 232, 2, 33, 2];
// array1.sort((a, b) => b - a);
// console.log(array1);
////Next part
// function quarter(month: number): string {
//   let quart: number;
//   if (month >= 1 && month <= 3) quart = 1;
//   else if (month >= 4 && month <= 6) quart = 2;
//   else if (month >= 7 && month <= 9) quart = 3;
//   else if (month >= 10 && month <= 12) quart = 4;
//   else return 'month is inccorect';
//   return `Current quarter is ${quart}`;
// }
// console.log(quarter(2));
// console.log(quarter(12));
// console.log(quarter(6));
////Next part
// function checkSheep(checkArray: string[]): void {
//   const lengthOfArray = checkArray.length;
//   for (let i = 0; i < checkArray.length; i++) {
//     if (checkArray[i] === 'wolf')
//       if (i === lengthOfArray - 1) {
//         console.log('Pls go away and stop eating my sheep');
//       } else {
//         const sheepMember = lengthOfArray - i - 1;
//         console.log(`Oi! Sheep number ${sheepMember}! You are about to be eaten by a wolf!`);
//       }
//   }
// }
// const arrayOfSheeps: string[] = ['sheep', 'sheep', 'wolf', 'sheep'];
// checkSheep(arrayOfSheeps);
// const arrayOfSheeps2: string[] = ['sheep', 'sheep', 'sheep', 'sheep', 'wolf'];
// checkSheep(arrayOfSheeps2);
////Next part (football points)
function pointsCalculate(games) {
    let totalPoints = 0;
    for (const game of games) {
        const [x, y] = game.split(':');
        const myTeam = +x;
        const enemyTeam = +y;
        if (myTeam > enemyTeam) {
            totalPoints += 3;
        }
        else if (x === y) {
            totalPoints += 1;
        }
    }
    return totalPoints;
}
const scores = pointsCalculate(['1:2', '2:4', '1:1', '4:2', '12:2', '2:1', 'ds']);
console.log(scores);
//# sourceMappingURL=arrayTask.js.map