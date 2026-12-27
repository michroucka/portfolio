import { describe, expect, it } from "vitest";
import {
	appointments,
	dayEnd,
	dayStart,
	formatTime,
	getHeight,
	getSceneState,
	getTop,
	newAppointment,
	type Appointment,
} from "./diary";

function overlaps(a: Appointment, b: Appointment): boolean {
	return (
		a.day === b.day &&
		a.start < b.start + b.duration &&
		b.start < a.start + a.duration
	);
}

describe("positions in the day", () => {
	it("places the start, the middle and the end of the day", () => {
		expect(getTop(dayStart)).toBe(0);
		expect(getTop((dayStart + dayEnd) / 2)).toBe(50);
		expect(getTop(dayEnd)).toBe(100);
	});

	it("makes the whole day as tall as the calendar", () => {
		expect(getHeight(dayEnd - dayStart)).toBe(100);
	});
});

describe("appointments", () => {
	const all = [...appointments, newAppointment];

	it("fit into the working day", () => {
		for (const { start, duration } of all) {
			expect(start).toBeGreaterThanOrEqual(dayStart);
			expect(start + duration).toBeLessThanOrEqual(dayEnd);
		}
	});

	it("never overlap, including the new one", () => {
		for (const [index, first] of all.entries()) {
			for (const second of all.slice(index + 1)) {
				expect(overlaps(first, second)).toBe(false);
			}
		}
	});
});

describe("formatTime", () => {
	it.each([
		[9, "9:00"],
		[10.25, "10:15"],
		[15.5, "15:30"],
	])("%d -> %s", (time, expected) => {
		expect(formatTime(time)).toBe(expected);
	});
});

describe("getSceneState", () => {
	it.each([
		[0, "diary"],
		[0.3, "calendar"],
		[0.45, "calendar"],
		[0.55, "booking"],
		[0.65, "confirmed"],
		[0.75, "booked"],
		[1, "notified"],
	] as const)("at %d shows %s", (progress, step) => {
		expect(getSceneState(progress).step).toBe(step);
	});

	it("turns the page gradually and stays within 0 and 1", () => {
		const turns = [0, 0.1, 0.2, 0.3, 0.4, 1].map(
			(progress) => getSceneState(progress).turn,
		);
		expect(turns[0]).toBe(0);
		expect(turns.at(-1)).toBe(1);
		expect(turns).toEqual(turns.toSorted((a, b) => a - b));
	});

	it("has the page fully turned before the booking starts", () => {
		expect(getSceneState(0.483)).toEqual({ step: "booking", turn: 1 });
	});
});
