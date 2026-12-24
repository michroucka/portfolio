import { describe, expect, it } from "vitest";
import { mergeSummary } from "./prefill";

const heading = "Selection";
const labels = ["Pages", "Extras", "Price (approx.)"];
const summary = {
	heading,
	details: [
		{ label: "Pages", value: "2" },
		{ label: "Price (approx.)", value: "200" },
	],
};
const block = "---\nSelection:\nPages: 2\nPrice (approx.): 200";
const earlierBlock =
	"---\nSelection:\nPages: 1\nExtras: Logo\nPrice (approx.): 100";

describe("mergeSummary", () => {
	it.each([
		{
			name: "leaves an empty line for the visitor in an empty message",
			message: "",
			expected: `\n\n${block}`,
		},
		{
			name: "keeps the visitor's own text above the summary",
			message: "Hello",
			expected: `Hello\n\n${block}`,
		},
		{
			name: "replaces the summary of an earlier click",
			message: `Hello\n\n${earlierBlock}`,
			expected: `Hello\n\n${block}`,
		},
		{
			name: "keeps text written right below the earlier summary",
			message: `${earlierBlock}\nCall me`,
			expected: `Call me\n\n${block}`,
		},
		{
			name: "keeps a separator that belongs to the visitor's text",
			message: "Hello\n---\nJohn",
			expected: `Hello\n---\nJohn\n\n${block}`,
		},
	])("$name", ({ message, expected }) => {
		expect(mergeSummary(message, summary, labels)).toBe(expected);
	});

	it("removes the earlier summary when there is nothing to summarize", () => {
		const message = `Hello\n\n${earlierBlock}`;
		expect(mergeSummary(message, { heading, details: [] }, labels)).toBe(
			"Hello",
		);
	});
});
