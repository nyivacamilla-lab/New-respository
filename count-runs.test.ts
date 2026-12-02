import { expect, test } from 'vitest';
import { countRuns } from './count-runs';

test('counts consecutive bits in input order', () => {
    expect(countRuns('111001')).toEqual([
        { bit: '1', count: 3 },
        { bit: '0', count: 2 },
        { bit: '1', count: 1 },
    ]);
});

test('counts four zeros as a single run', () => {
    expect(countRuns('0000')).toEqual([
        { bit: '0', count: 4 },
    ]);
});

test('splits alternating bits into four single-bit runs', () => {
    expect(countRuns('1010')).toEqual([
        { bit: '1', count: 1 },
        { bit: '0', count: 1 },
        { bit: '1', count: 1 },
        { bit: '0', count: 1 },
    ]);
});

test('handles a single bit', () => {
    expect(countRuns('1')).toEqual([
        { bit: '1', count: 1 },
    ]);
});

test('returns an empty array for an empty string', () => {
    expect(countRuns('')).toEqual([]);
});
