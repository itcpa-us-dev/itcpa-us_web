// Self-check for the "next date" countdown. Usage: node scripts/check-deadline.mjs
import assert from 'node:assert/strict';
import { nextDeadline } from '../src/utils/Deadline/index.ts';

const items = [
	{ month: 1, day: 15 },
	{ month: 4, day: 15 },
	{ month: 10, day: 15 },
];
const check = (now, month, days) => {
	const next = nextDeadline(items, now);
	assert.deepEqual([next.item.month, next.days], [month, days]);
};
check(new Date(2026, 11, 28, 23, 59), 1, 18); // across new year
check(new Date(2027, 0, 16), 4, 89); // day after one passes, across the clock change
check(new Date(2027, 3, 14), 4, 1);
check(new Date(2027, 3, 15, 18), 4, 0); // still due today
check(new Date(2027, 9, 16), 1, 91); // last date of the year passed
console.log('deadline countdown ok');
