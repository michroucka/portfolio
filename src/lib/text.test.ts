import { describe, expect, it } from "vitest";
import { getNameFit, splitLastWord, splitWords } from "./text";

describe("splitLastWord", () => {
	it("splits a sentence before the last word", () => {
		expect(splitLastWord("Weby a aplikace pro malé firmy")).toEqual({
			lead: "Weby a aplikace pro malé",
			lastWord: "firmy",
		});
	});

	it("returns the whole text as the last word when there is no space", () => {
		expect(splitLastWord("firmy")).toEqual({ lead: "", lastWord: "firmy" });
	});

	it("ignores leading and trailing whitespace", () => {
		expect(splitLastWord("  malé firmy  ")).toEqual({
			lead: "malé",
			lastWord: "firmy",
		});
	});

	// A non-breaking space binds a one-letter preposition to the next word (Czech typography),
	// so the split must not treat it as a word boundary.
	it("does not split on a non-breaking space", () => {
		expect(splitLastWord("pro malé a firmy")).toEqual({
			lead: "pro malé",
			lastWord: "a firmy",
		});
	});
});

describe("splitWords", () => {
	it("splits a heading into words", () => {
		expect(splitWords("Jak spolupráce probíhá")).toEqual([
			"Jak",
			"spolupráce",
			"probíhá",
		]);
	});

	it("keeps words bound by a non-breaking space together", () => {
		expect(splitWords("O\u00a0mně")).toEqual(["O\u00a0mně"]);
	});

	it("ignores extra spaces", () => {
		expect(splitWords("  Časté   otázky ")).toEqual(["Časté", "otázky"]);
	});
});

describe("getNameFit", () => {
	it("measures the whole name and its longest word", () => {
		expect(getNameFit("Kavárna U Mlýna")).toEqual({
			"--name-length": 15,
			"--longest-word": 7,
		});
	});

	it("never returns zero, which CSS could not divide by", () => {
		expect(getNameFit("")).toEqual({
			"--name-length": 1,
			"--longest-word": 1,
		});
	});
});
