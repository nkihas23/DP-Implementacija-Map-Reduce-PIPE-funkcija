export function assertFunction(value, message = "Vrijednost mora biti funkcija.") {
    if (typeof value !== "function") {
        throw new TypeError(message);
    }
}

export function assertArray(value, message = "Vrijednost mora biti niz.") {
    if (!Array.isArray(value)) {
        throw new TypeError(message);
    }
}