// Puts the current summary into the message without losing what the visitor has typed:
// a summary from an earlier click is replaced, anything else stays below the new one.
export function mergeSummary(
	message: string,
	previousSummary: string,
	summary: string,
): string {
	const ownText = (
		previousSummary ? message.replace(previousSummary, () => "") : message
	).trim();
	return [summary, ownText].filter(Boolean).join("\n\n");
}
