export interface Summary {
	heading: string;
	details: { label: string; value: string }[];
}

const SEPARATOR = "---";

function escapeRegExp(text: string): string {
	return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function formatSummary({ heading, details }: Summary): string {
	return [
		SEPARATOR,
		`${heading}:`,
		...details.map(({ label, value }) => `${label}: ${value}`),
	].join("\n");
}

// Found by its shape, not by remembering the inserted text: browsers restore the message
// when the visitor returns to the page, but not the state of the script.
function removeSummary(
	message: string,
	heading: string,
	labels: string[],
): string {
	const detailLine = `\\n(?:${labels.map(escapeRegExp).join("|")}): [^\\n]*`;
	const block = new RegExp(
		`^${SEPARATOR}\\n${escapeRegExp(heading)}:(?:${detailLine})*$`,
		"gm",
	);
	return message.replace(block, "").trim();
}

// Puts the summary under a separator, below the visitor's own text, and replaces the summary
// of an earlier click. The message starts with an empty line when there is no text yet, so it
// is clear where to write. Without details only the earlier summary is removed.
export function mergeSummary(
	message: string,
	summary: Summary,
	knownLabels: string[],
): string {
	const ownText = removeSummary(message, summary.heading, knownLabels);
	return summary.details.length > 0
		? `${ownText}\n\n${formatSummary(summary)}`
		: ownText;
}
