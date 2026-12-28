import { describe, it, expect } from "vitest";
import { bubbleSort } from "./bubbleSort";
import data from "./unsorted_decimal_array.json";

describe("bubbleSort", () => {
    it("sorts an unsorted array that needs several passes", () => {
        expect(bubbleSort([5, 4, 3, 2, 1])).toEqual([1, 2, 3, 4, 5]);
    });

    it("keeps an already sorted array the same", () => {
        expect(bubbleSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
    });

    it("sorts in descending order", () => {
        expect(bubbleSort([3, 1, 4, 2], "descending")).toEqual([4, 3, 2, 1]);
    });

    it("handles duplicate values", () => {
        expect(bubbleSort([5, 3, 5, 1, 3])).toEqual([1, 3, 3, 5, 5]);
    });

    it("handles negative numbers, zero and decimals", () => {
        expect(bubbleSort([3.5, -1, 0, -2.25, 2])).toEqual([-2.25, -1, 0, 2, 3.5]);
    });

    it("handles an array with one element", () => {
        expect(bubbleSort([7])).toEqual([7]);
    });

    it("handles an empty array", () => {
        expect(bubbleSort([])).toEqual([]);
    });

    it("accepts a number as direction", () => {
        expect(bubbleSort([3, 1, 4, 2], -1)).toEqual([4, 3, 2, 1]);
        expect(bubbleSort([3, 1, 4, 2], 1)).toEqual([1, 2, 3, 4]);
    });

    it("keeps the original array unchanged", () => {
        const original = [3, 1, 2];
        bubbleSort(original);
        expect(original).toEqual([3, 1, 2]);
    });
});
