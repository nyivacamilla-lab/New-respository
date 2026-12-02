export function countRuns(bits: string): { bit: string; count: number }[] {
    const runs: { bit: string; count: number }[] = [];

    for (const bit of bits) {
        const last = runs[runs.length - 1];
        if (last && last.bit === bit) {
            last.count = last.count + 1;
        } else {
            runs.push({ bit: bit, count: 1 });
        }
    }

    return runs;
}
