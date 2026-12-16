import {reduce} from "./reduce.js";

export function filter(predicate, array){
    if(typeof predicate !== "function"){
        throw new TypeError("Prvi argument mora biti funkcija")
    }

    if(!Array.isArray(array)){
        throw new TypeError("Drugi argument mora biti niz")
    }

    return reduce(
        (result, element) => {
            if(predicate(element)){
                result.push(element);
            }

            return result;
        },
        [],
        array
    );
}