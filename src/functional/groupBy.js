import { reduce} from "./reduce.js";

export function groupBy(keyFn, array){
    if(typeof keyFn !== "function"){
        throw new TypeError("Prvi argument mora biti funkcija")
    }

    if(!Array.isArray(array)){
        throw new TypeError("Drugi argument mora biti niz")
    }

    return reduce(
        (groups, element) => {
            const key = keyFn(element);

            if(typeof key !== "string" && typeof key !== "number"){
                throw new TypeError("Funkcija grupiranja mora vratiti tekst ili broj")
            }

            if(groups[key] === undefined){
                groups[key] = [];
            }

            groups[key].push(element);

            return groups;
        },
        Object.create(null),
        array
    )
}