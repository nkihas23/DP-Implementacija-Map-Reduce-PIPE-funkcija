import { assertArray, assertFunction } from "./assertions.js";

export function map(fn, array){
    assertFunction(fn, "Prvi argument mora biti funkcija");
    assertArray(array, "Drugi argument mora biti niz");

    let rezultat = [];
    for(let i = 0; i < array.length; i++){
        rezultat.push(fn(array[i]));
    }
    return rezultat;
}