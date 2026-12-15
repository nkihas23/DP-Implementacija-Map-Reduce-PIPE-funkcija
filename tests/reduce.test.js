import { test } from "node:test";
import assert from "node:assert/strict";
import { reduce } from "../src/functional/reduce.js";

test("reduce zbraja brojeve", () => {
    assert.equal(
        reduce((acc, x) => acc + x, 0, [1, 2, 3]),
        6
    );
});

test("reduce mnozi brojeve", () => {
    assert.equal(
        reduce((acc, x) => acc * x, 1, [2, 3, 4]),
        24
    );
});

test("reduce uzima u obzir pocetnu vrijednost", () => {
    assert.equal(
        reduce((acc, x) => acc + x, 10, [1, 2, 3]),
        16
    );
});

test("reduce spaja tekst", () => {
    assert.equal(
        reduce((acc, x) => acc + x, "", ["a", "b", "c"]),
        "abc"
    );
});

test("reduce zbraja vrijednosti iz objekata", () => {
    const input = [{ price: 10 }, { price: 20 }];

    assert.equal(
        reduce((acc, x) => acc + x.price, 0, input),
        30
    );
});

test("reduce za prazan niz vraca pocetnu vrijednost bez poziva funkcije", () => {
    const initialValue = { total: 0 };
    let calls = 0;

    const result = reduce((acc, x) => {
        calls++;
        return acc;
    }, initialValue, []);

    assert.strictEqual(result, initialValue);
    assert.equal(calls, 0);
});

test("reduce za jedan element izvrsava jednu iteraciju", () => {
    let calls = 0;

    const result = reduce((acc, x) => {
        calls++;
        return acc + x;
    }, 10, [5]);

    assert.equal(result, 15);
    assert.equal(calls, 1);
});

test("reduce baca TypeError za neispravnu funkciju", () => {
    for (const fn of [null, undefined, 5, "test", {}]) {
        assert.throws(
            () => reduce(fn, 0, [1, 2]),
            TypeError
        );
    }
});

test("reduce provjerava funkciju i kada je niz prazan", () => {
    assert.throws(
        () => reduce(null, 0, []),
        TypeError
    );
});

test("reduce baca TypeError za neispravan niz", () => {
    for (const input of [null, undefined, 123, "abc", {}]) {
        assert.throws(
            () => reduce((acc, x) => acc + x, 0, input),
            TypeError
        );
    }
});

test("reduce podrzava objekt kao akumulator", () => {
    const result = reduce(
        (acc, x) => ({
            total: acc.total + x,
            count: acc.count + 1
        }),
        { total: 0, count: 0 },
        [2, 4, 6]
    );

    assert.deepEqual(result, { total: 12, count: 3 });
});

test("reduce podrzava niz kao akumulator", () => {
    const result = reduce(
        (acc, x) => [...acc, x * 2],
        [],
        [1, 2, 3]
    );

    assert.deepEqual(result, [2, 4, 6]);
});

test("reduce dopusta null kao pocetnu vrijednost", () => {
    const result = reduce(
        (acc, x) => {
            assert.strictEqual(acc, null);
            return x;
        },
        null,
        [5]
    );

    assert.equal(result, 5);
});

test("reduce za prazan niz zadrzava null pocetnu vrijednost", () => {
    assert.strictEqual(
        reduce((acc, x) => x, null, []),
        null
    );
});

test("reduce izvrsava oduzimanje slijeva nadesno", () => {
    // ((10 - 1) - 2) - 3 = 4
    assert.equal(
        reduce((acc, x) => acc - x, 10, [1, 2, 3]),
        4
    );
});

test("reduce izvrsava dijeljenje slijeva nadesno", () => {
    // (100 / 2) / 5 = 10
    assert.equal(
        reduce((acc, x) => acc / x, 100, [2, 5]),
        10
    );
});

test("reduce propagira iznimku iz proslijedjene funkcije", () => {
    const error = new Error("Greska u funkciji.");

    assert.throws(
        () => reduce(() => {
            throw error;
        }, 0, [1, 2]),
        thrown => thrown === error
    );
});