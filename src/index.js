import {map} from './functional/map.js';

const numbers = [1,2,3];
const result = map(x => x * 2, numbers);

console.log(result)
console.log(numbers)