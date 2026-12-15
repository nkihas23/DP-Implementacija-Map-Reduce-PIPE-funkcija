import { test } from "node:test";
import assert from "node:assert/strict";
import { pipe } from "../src/functional/pipe.js";

test("pipe povezuje dvije funkcije slijeva nadesno", () => {
    const calculate = pipe(
        x => x + 1,
        x => x * 2
    );

    assert.equal(calculate(3), 8);
});

test("pipe povezuje vise funkcija", () => {
    const calculate = pipe(
        x => x + 2,
        x => x * 3,
        x => x - 1
    );

    assert.equal(calculate(4), 17);
});

test("pipe obradjuje tekst", () => {
    const format = pipe(
        text => text.trim(),
        text => text.toUpperCase()
    );

    assert.equal(format("  pozdrav  "), "POZDRAV");
});

test("pipe dopusta promjenu tipa izmedju koraka", () => {
    const calculate = pipe(
        text => Number(text),
        number => number * 2,
        number => String(number)
    );

    assert.equal(calculate("5"), "10");
});

test("pipe prosljedjuje objekte i nizove", () => {
    const getFirstId = pipe(
        data => data.items,
        items => items[0],
        item => item.id
    );

    assert.equal(
        getFirstId({ items: [{ id: 7 }, { id: 9 }] }),
        7
    );
});

test("pipe bez funkcija vraca ulaznu vrijednost", () => {
    assert.equal(pipe()(5), 5);
});

test("pipe bez funkcija zadrzava referencu objekta", () => {
    const input = { value: 5 };

    assert.strictEqual(pipe()(input), input);
});

test("pipe s jednom funkcijom primjenjuje tu funkciju", () => {
    const triple = pipe(x => x * 3);

    assert.equal(triple(4), 12);
});

test("pipe vraca funkciju", () => {
    assert.equal(typeof pipe(x => x), "function");
});

test("pipe ne izvrsava funkcije tijekom stvaranja cjevovoda", () => {
    let calls = 0;

    const calculate = pipe(x => {
        calls++;
        return x + 1;
    });

    assert.equal(calls, 0);
    assert.equal(calculate(3), 4);
    assert.equal(calls, 1);
});

test("pipe svaki korak izvrsava jednom i pravilnim redoslijedom", () => {
    const order = [];

    const calculate = pipe(
        x => {
            order.push("first");
            return x + 1;
        },
        x => {
            order.push("second");
            return x * 2;
        },
        x => {
            order.push("third");
            return x - 3;
        }
    );

    assert.equal(calculate(4), 7);
    assert.deepEqual(order, ["first", "second", "third"]);
});

test("pipe se moze pozvati vise puta s razlicitim ulazima", () => {
    const calculate = pipe(
        x => x + 1,
        x => x * 2
    );

    assert.equal(calculate(2), 6);
    assert.equal(calculate(5), 12);
    assert.equal(calculate(2), 6);
});

test("pipe dopusta null kao ulaz", () => {
    const calculate = pipe(
        x => x === null ? 0 : x,
        x => x + 1
    );

    assert.equal(calculate(null), 1);
});

test("pipe prosljedjuje undefined sljedecoj funkciji", () => {
    const calculate = pipe(
        () => undefined,
        x => x === undefined ? "nema vrijednosti" : x
    );

    assert.equal(calculate(5), "nema vrijednosti");
});

test("pipe propagira iznimku i zaustavlja daljnje korake", () => {
    const error = new Error("Greska u cjevovodu.");
    let nextCalled = false;

    const calculate = pipe(
        x => x + 1,
        () => {
            throw error;
        },
        x => {
            nextCalled = true;
            return x * 2;
        }
    );

    assert.throws(
        () => calculate(3),
        thrown => thrown === error
    );

    assert.equal(nextCalled, false);
});

test("pipe baca TypeError za argument koji nije funkcija", () => {
    for (const value of [null, undefined, 5, "test", {}, []]) {
        assert.throws(() => pipe(value), TypeError);
    }
});

test("pipe provjerava svaki argument", () => {
    assert.throws(
        () => pipe(x => x + 1, null, x => x * 2),
        TypeError
    );
});