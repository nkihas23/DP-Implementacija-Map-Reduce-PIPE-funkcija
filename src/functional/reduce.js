import { assertFunction, assertArray } from "./assertions.js";

export function reduce(fn, initialValue, array){
    assertFunction(fn, "Prvi argument mora biti funkcija");
    assertArray(array, "Treći argument mora biti niz");

    let accumulator = initialValue;

    for(let i = 0; i < array.length; i++){
        accumulator = fn(accumulator, array[i]);
    }

    return accumulator;
}