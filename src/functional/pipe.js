import { assertFunction } from "./assertions.js";

export function pipe(...functions){
    for(let i = 0; i < functions.length; i++){
        assertFunction(functions[i], `Argument na poziciji ${i} nije funkcija.`);
    }

    return function(initalValue){
        let result = initalValue;

        for(let i = 0; i < functions.length; i++){
            result = functions[i](result);
        }

        return result;
    }
}