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