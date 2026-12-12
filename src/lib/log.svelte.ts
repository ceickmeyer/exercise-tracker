// Workout log, kept in localStorage on the phone.
// { "2026-12-12": { day: 6, done: { "d6-curls": 2, ... } } }  — done[id] = sets completed.

import { dayByN, exercisesOf, units } from './program.ts';

export type DayLog = { day: number; done: Record<string, number> };
type Log = Record<string, DayLog>;

const KEY = 'exercise-tracker:v1';

function load(): Log {
	if (typeof localStorage === 'undefined') return {};
	try {
		return JSON.parse(localStorage.getItem(KEY) ?? '{}');
	} catch {
		return {};
	}
}

export const log: Log = $state(load());

function save() {
	localStorage.setItem(KEY, JSON.stringify(log));
}

export function dateKey(d = new Date()) {
	const p = (n: number) => String(n).padStart(2, '0');
	return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function parseKey(key: string) {
	const [y, m, d] = key.split('-').map(Number);
	return new Date(y, m - 1, d);
}

/** Monday = Day 1 … Sunday = Day 7, unless that date was set to another day. */
export function defaultDay(key: string) {
	return ((parseKey(key).getDay() + 6) % 7) + 1;
}

export function dayFor(key: string) {
	return log[key]?.day ?? defaultDay(key);
}

export function setDay(key: string, n: number) {
	if (log[key]) log[key].day = n;
	else log[key] = { day: n, done: {} };
	save();
}

export function setCount(key: string, id: string, count: number) {
	if (!log[key]) log[key] = { day: defaultDay(key), done: {} };
	if (count > 0) log[key].done[id] = count;
	else delete log[key].done[id];
	save();
}

/** Exercises fully done / total, for the day that date is set to. */
export function progress(key: string) {
	const entry = log[key];
	const items = exercisesOf(dayByN(dayFor(key)));
	const done = entry ? items.filter((ex) => (entry.done[ex.id] ?? 0) >= units(ex)).length : 0;
	const started = entry ? items.some((ex) => (entry.done[ex.id] ?? 0) > 0) : false;
	return { done, total: items.length, started };
}

export function exportJson() {
	return JSON.stringify(log, null, 1);
}

export function importJson(text: string) {
	const data = JSON.parse(text) as Log;
	if (typeof data !== 'object' || data === null || Array.isArray(data)) throw new Error('Not a backup file');
	for (const [k, v] of Object.entries(data)) {
		if (!/^\d{4}-\d\d-\d\d$/.test(k) || typeof v?.day !== 'number' || typeof v?.done !== 'object')
			throw new Error(`Bad entry ${k}`);
	}
	for (const k of Object.keys(log)) delete log[k];
	Object.assign(log, data);
	save();
}
