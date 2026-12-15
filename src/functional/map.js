export function map(fn, array){
    let emptyArray = [];
    array.forEach((item) => {
        emptyArray.push(fn(item));
    })
    return emptyArray;
}