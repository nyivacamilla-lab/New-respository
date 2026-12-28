export function bubbleSort(
    arr: number[],
    direction: string | number | boolean = "ascending"
): number[] {

    const copyArray: number[] = Array.from(arr);

    let isDescending = false;
    if (direction === "descending" || direction === "desc") {
        isDescending = true;
    }
    if (direction === -1) {
        isDescending = true;
    }
    if (direction === false) {
        isDescending = true;
    }


    let swappedInThisPass = true;

while (swappedInThisPass) {
    swappedInThisPass = false;

        for (let i = 0; i < copyArray.length - 1; i++) {
            let shouldSwap = false;

            if (isDescending) {
                shouldSwap = copyArray[i] < copyArray[i + 1];
            } else {
                shouldSwap = copyArray[i] > copyArray[i + 1];
            }


            if (shouldSwap) {
                const temp = copyArray[i];
                copyArray[i] = copyArray[i + 1];
                copyArray[i + 1] = temp;
                swappedInThisPass = true;
            }
        }
    }


    return copyArray;
}