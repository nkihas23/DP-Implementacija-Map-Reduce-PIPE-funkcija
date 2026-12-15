import {map} from './functional/map.js';

const numbers = [1,2,3];
const letters = ['a', 'b', 'c'];
const result = map(x => x.toUpperCase(), letters);

console.log(result)
console.log(numbers)