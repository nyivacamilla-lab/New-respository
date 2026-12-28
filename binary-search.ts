export function binarySearch(array: Array<number>, target: number): number | undefined {
    let low = 0;
    let high = array.length - 1;

    while (low <= high) {
        const middle = Math.floor((low + high) / 2);

        if (array[middle] === target) {
            return middle;
        } else if (array[middle] < target) {
            low = middle + 1;
        } else {
            high = middle - 1;
        }
    }

    return undefined;
}
