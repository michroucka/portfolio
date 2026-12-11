import { describe, expect, it } from "vitest";
import {
	bindSingleLetterWords,
	bindSingleLetterWordsInHtml,
} from "./czech-typography";

const nbsp = " ";

describe("bindSingleLetterWords", () => {
	it.each([
		["v kalendáři", `v${nbsp}kalendáři`],
		["Z Plzeňska pro celou ČR", `Z${nbsp}Plzeňska pro celou ČR`],
		["web a aplikace", `web a${nbsp}aplikace`],
		["k nalezení", `k${nbsp}nalezení`],
		["o projektu", `o${nbsp}projektu`],
		["u nás", `u${nbsp}nás`],
		["s tím i se mnou", `s${nbsp}tím i${nbsp}se mnou`],
	])("binds %j", (input, expected) => {
		expect(bindSingleLetterWords(input)).toBe(expected);
	});

	it("binds a chain of one-letter words", () => {
		expect(bindSingleLetterWords("weby a v Plzni")).toBe(
			`weby a${nbsp}v${nbsp}Plzni`,
		);
	});

	it("binds after an opening quote or parenthesis", () => {
		expect(bindSingleLetterWords("(v Plzni) „a pak“")).toBe(
			`(v${nbsp}Plzni) „a${nbsp}pak“`,
		);
	});

	it("leaves one-letter endings of longer words alone", () => {
		expect(bindSingleLetterWords("firma s.r.o. pro nás")).toBe(
			"firma s.r.o. pro nás",
		);
		expect(bindSingleLetterWords("Plzeňska pro")).toBe("Plzeňska pro");
	});

	it("leaves other one-letter words alone", () => {
		expect(bindSingleLetterWords("bod B je hotový")).toBe(
			"bod B je hotový",
		);
	});
});

describe("bindSingleLetterWordsInHtml", () => {
	it("binds words in text between tags", () => {
		expect(
			bindSingleLetterWordsInHtml("<p>V Plzni <b>a</b> v Praze</p>"),
		).toBe(`<p>V${nbsp}Plzni <b>a</b> v${nbsp}Praze</p>`);
	});

	it("keeps attributes unchanged", () => {
		const html = '<meta name="description" content="weby v Plzni">';
		expect(bindSingleLetterWordsInHtml(html)).toBe(html);
	});

	it.each([
		'<script>const label = "v Plzni";</script>',
		'<script type="application/ld+json">{"name":"a v Plzni"}</script>',
		"<style>.a > .b { content: 'a b'; }</style>",
		"<textarea>v Plzni</textarea>",
		"<pre>v Plzni</pre>",
		"<!-- v Plzni -->",
	])("keeps %s unchanged", (html) => {
		expect(bindSingleLetterWordsInHtml(html)).toBe(html);
	});
});
