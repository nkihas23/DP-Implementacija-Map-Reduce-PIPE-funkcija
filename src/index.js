import { pipe } from "./functional/pipe.js";

const calculate = pipe(
    x => x + 1,
    x => x * 2,
    x => x - 3
);

console.log(calculate(5)); // 9

console.log(pipe()(5)); // 5