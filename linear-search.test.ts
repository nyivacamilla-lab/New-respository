import { expect, it, describe } from "vitest";
import { linearSearch } from "./linear-search";
import unsortedArray from "./unsorted-decimal-array.json";

describe("linearSearch", () => {
    it("finds the first occurrence of 694.76 and returns its index", () => {
        expect(linearSearch(unsortedArray, 694.76)).toBe(999);
    });

    it("returns undefined when the target is not in the array", () => {
        expect(linearSearch(unsortedArray, 12345.67)).toBe(undefined);
    });
});

