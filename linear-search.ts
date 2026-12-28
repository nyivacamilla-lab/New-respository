export function linearSearch(array: Array<number>, target: number): number | undefined {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === target) {
            return i;
        }
    }
    return undefined;
}

