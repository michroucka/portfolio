import { describe, expect, it } from "vitest";
import { mergeSummary } from "./prefill";

describe("mergeSummary", () => {
	it.each([
		{
			name: "leaves an empty line for the visitor in an empty message",
			message: "",
			previous: "",
			summary: "Estimate A",
			expected: "\n\n---\nEstimate A",
		},
		{
			name: "keeps the visitor's own text above the summary",
			message: "Hello",
			previous: "",
			summary: "Estimate A",
			expected: "Hello\n\n---\nEstimate A",
		},
		{
			name: "replaces the summary of an earlier click",
			message: "Hello\n\n---\nEstimate A",
			previous: "Estimate A",
			summary: "Estimate B",
			expected: "Hello\n\n---\nEstimate B",
		},
		{
			name: "removes the earlier summary when there is no new one",
			message: "Hello\n\n---\nEstimate A",
			previous: "Estimate A",
			summary: "",
			expected: "Hello",
		},
		{
			name: "keeps a summary the visitor has edited as their own text",
			message: "Estimate A, but cheaper",
			previous: "Estimate A\nPages: 1",
			summary: "Estimate B",
			expected: "Estimate A, but cheaper\n\n---\nEstimate B",
		},
	])("$name", ({ message, previous, summary, expected }) => {
		expect(mergeSummary(message, previous, summary)).toBe(expected);
	});
});
