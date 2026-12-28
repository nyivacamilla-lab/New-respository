import { expect, it, describe } from "vitest";
import { binarySearch } from "./binary-search";
import sortedArray from "./sorted-decimal-array.json";

describe("binarySearch", () => {
    it("finds 999.85 and returns its index", () => {
        expect(binarySearch(sortedArray, 999.85)).toBe(999);
    });

    it("returns undefined when the target is not in the array", () => {
        expect(binarySearch(sortedArray, 12345.67)).toBe(undefined);
    });
});
