export type SplitText = {
	lead: string;
	lastWord: string;
};

export function splitLastWord(text: string): SplitText {
	const trimmed = text.trim();
	const lastSpaceIndex = trimmed.lastIndexOf(" ");
	return lastSpaceIndex === -1
		? {
				lead: "",
				lastWord: trimmed,
			}
		: {
				lead: trimmed.substring(0, lastSpaceIndex),
				lastWord: trimmed.substring(lastSpaceIndex + 1),
			};
}

/** Splits on regular spaces only, so words bound by a non-breaking space stay in one piece. */
export function splitWords(text: string): string[] {
	return text.split(/[ \t\n]+/).filter((word) => word !== "");
}

/** Lengths of a business name that CSS divides by, so a sample site can set the name as large as it fits. */
export function getNameFit(
	name: string,
): Record<"--name-length" | "--longest-word", number> {
	const lengths = name.split(/\s+/).map((word) => word.length);
	return {
		"--name-length": Math.max(name.length, 1),
		"--longest-word": Math.max(...lengths, 1),
	};
}
