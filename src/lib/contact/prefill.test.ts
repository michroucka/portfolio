import { describe, expect, it } from "vitest";
import { mergeSummary } from "./prefill";

describe("mergeSummary", () => {
	it.each([
		{
			name: "fills an empty message",
			message: "",
			previous: "",
			summary: "Estimate A",
			expected: "Estimate A",
		},
		{
			name: "keeps the visitor's own text below the summary",
			message: "Hello",
			previous: "",
			summary: "Estimate A",
			expected: "Estimate A\n\nHello",
		},
		{
			name: "replaces the summary of an earlier click",
			message: "Estimate A\n\nHello",
			previous: "Estimate A",
			summary: "Estimate B",
			expected: "Estimate B\n\nHello",
		},
		{
			name: "removes the earlier summary when there is no new one",
			message: "Estimate A\n\nHello",
			previous: "Estimate A",
			summary: "",
			expected: "Hello",
		},
		{
			name: "keeps a summary the visitor has edited as their own text",
			message: "Estimate A, but cheaper",
			previous: "Estimate A\nPages: 1",
			summary: "Estimate B",
			expected: "Estimate B\n\nEstimate A, but cheaper",
		},
	])("$name", ({ message, previous, summary, expected }) => {
		expect(mergeSummary(message, previous, summary)).toBe(expected);
	});
});
