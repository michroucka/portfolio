const SEPARATOR = "---";

function summaryBlock(summary: string): string {
	return `${SEPARATOR}\n${summary}`;
}

// Puts the summary under a separator, below the visitor's own text. The message starts with
// an empty line when there is no text yet, so it is clear where to write.
// A summary from an earlier click is replaced.
export function mergeSummary(
	message: string,
	previousSummary: string,
	summary: string,
): string {
	const ownText = (
		previousSummary
			? message.replace(summaryBlock(previousSummary), () => "")
			: message
	).trim();
	return summary ? `${ownText}\n\n${summaryBlock(summary)}` : ownText;
}
