import { test } from "node:test";
import assert from "node:assert/strict";
import { map } from "../src/functional/map.js";

test("map transformira elemente i ne mijenja ulaz", () => {
    const input = [1, 2, 3];

    const result = map(x => x * 2, input);

    assert.deepEqual(result, [2, 4, 6]);
    assert.deepEqual(input, [1, 2, 3]);
    assert.notStrictEqual(result, input);
});

test("map za prazan niz vraca prazan niz", () => {
    assert.deepEqual(map(x => x * 2, []), []);
});

test("map pretvara tekst u velika slova", () => {
    assert.deepEqual(
        map(x => x.toUpperCase(), ["a", "b"]),
        ["A", "B"]
    );
});

test("map negira logicke vrijednosti", () => {
    assert.deepEqual(map(x => !x, [true, false]), [false, true]);
});

test("map pretvara brojeve u tekst", () => {
    assert.deepEqual(map(x => String(x), [1, 2]), ["1", "2"]);
});

test("map s identitetskom funkcijom zadrzava vrijednosti", () => {
    assert.deepEqual(map(x => x, [1, 2, 3]), [1, 2, 3]);
});

test("map s konstantnom funkcijom vraca jednake vrijednosti", () => {
    assert.deepEqual(map(x => 5, [1, 2, 3]), [5, 5, 5]);
});

test("map izdvaja id iz objekata", () => {
    assert.deepEqual(map(x => x.id, [{ id: 1 }, { id: 2 }]), [1, 2]);
});

test("map za prazan niz vraca prazan niz", () => {
    assert.deepEqual(map(x => x * 2, []), []);
});

test("map obradjuje niz s jednim elementom", () => {
    assert.deepEqual(map(x => x * 2, [5]), [10]);
});

test("map obradjuje negativne brojeve", () => {
    assert.deepEqual(map(x => x * 2, [-1, -2]), [-2, -4]);
});

test("map obradjuje nulu", () => {
    assert.deepEqual(map(x => x * 2, [0]), [0]);
});

test("map obradjuje decimalne brojeve", () => {
    assert.deepEqual(map(x => x * 2, [1.5, 2.5]), [3, 5]);
});

test("map zadrzava duplikate", () => {
    assert.deepEqual(map(x => x * 2, [2, 2, 2]), [4, 4, 4]);
});

test("map zadrzava null uz identitetsku funkciju", () => {
    assert.deepEqual(map(x => x, [null]), [null]);
});

test("map baca TypeError kada nema argumenata", () => {
    assert.throws(() => map(), TypeError);
});

test("map baca TypeError kada nedostaje niz", () => {
    assert.throws(() => map(x => x), TypeError);
});

test("map baca TypeError kada je funkcija null", () => {
    assert.throws(() => map(null, [1, 2]), TypeError);
});

test("map baca TypeError kada je funkcija undefined", () => {
    assert.throws(() => map(undefined, [1, 2]), TypeError);
});

test("map baca TypeError kada je prvi argument broj", () => {
    assert.throws(() => map(5, [1, 2]), TypeError);
});

test("map baca TypeError kada je prvi argument tekst", () => {
    assert.throws(() => map("test", [1, 2]), TypeError);
});

test("map baca TypeError kada je niz null", () => {
    assert.throws(() => map(x => x, null), TypeError);
});

test("map baca TypeError kada je niz undefined", () => {
    assert.throws(() => map(x => x, undefined), TypeError);
});

test("map baca TypeError kada je drugi argument broj", () => {
    assert.throws(() => map(x => x, 123), TypeError);
});

test("map baca TypeError kada je drugi argument tekst", () => {
    assert.throws(() => map(x => x, "abc"), TypeError);
});

test("map baca TypeError kada je drugi argument objekt", () => {
    assert.throws(() => map(x => x, {}), TypeError);
});

test("map provjerava funkciju i kada je niz prazan", () => {
    assert.throws(() => map(null, []), TypeError);
});