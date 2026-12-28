import { readFileSync } from 'node:fs';
import { linearSearch } from './linear-search.ts';
import { binarySearch } from './binary-search.ts';

const unsorted: number[] = JSON.parse(readFileSync('unsorted-decimal-array.json', 'utf8'));
const sorted: number[] = JSON.parse(readFileSync('sorted-decimal-array.json', 'utf8'));

console.log('Linear search:', linearSearch(unsorted, 694.76));
console.log('Binary search:', binarySearch(sorted, 999.85));