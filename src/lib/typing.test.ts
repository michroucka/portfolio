import { describe, expect, it } from "vitest";
import { cs } from "../i18n/cs";
import { en } from "../i18n/en";
import { getKeystrokes, getTypingEnd, typingDelay } from "./typing";

describe("getKeystrokes", () => {
	it("keeps every letter, including spaces and Czech accents", () => {
		const text = "Weby pro\u00a0živnostníky";
		const letters = getKeystrokes(text).map(({ letter }) => letter);
		expect(letters.join("")).toBe(text);
	});

	it("types each letter right after the previous one", () => {
		const keystrokes = getKeystrokes("Weby a aplikace");
		expect(keystrokes[0].start).toBe(typingDelay);
		for (const [index, { start }] of keystrokes.slice(1).entries()) {
			const previous = keystrokes[index];
			expect(start).toBe(previous.start + previous.duration);
		}
	});

	it("types unevenly, but never stalls between words", () => {
		const keystrokes = getKeystrokes(cs.hero.title);
		const spaces = keystrokes.filter(({ letter }) => /\s/.test(letter));
		const letters = keystrokes.filter(({ letter }) => !/\s/.test(letter));
		const slowest = Math.max(...letters.map(({ duration }) => duration));
		const fastest = Math.min(...letters.map(({ duration }) => duration));
		expect(slowest).toBeGreaterThan(3 * fastest);
		for (const { duration } of spaces) {
			expect(duration).toBeLessThan(slowest / 2);
		}
	});
});

describe("getTypingEnd", () => {
	it("is the end of the last letter", () => {
		const keystrokes = getKeystrokes("ab");
		expect(getTypingEnd(keystrokes)).toBe(
			keystrokes[1].start + keystrokes[1].duration,
		);
	});

	it("handles an empty text", () => {
		expect(getTypingEnd([])).toBe(typingDelay);
	});

	it.each([cs.hero.title, en.hero.title])(
		"does not keep the visitor waiting: %s",
		(title) => {
			expect(getTypingEnd(getKeystrokes(title))).toBeLessThan(4000);
		},
	);
});
