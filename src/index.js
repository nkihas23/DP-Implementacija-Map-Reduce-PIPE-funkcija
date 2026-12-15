import { reduce } from "./functional/reduce.js";

const numbers = [1, 2, 3, 4, 5];
const total = reduce((acc, x) => acc + x, 0, numbers);

console.log(total); // 15