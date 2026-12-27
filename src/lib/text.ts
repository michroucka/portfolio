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

// Rough widths of letters in the display serif of the café sample, in average lower-case letters.
function getLetterWidth(letter: string): number {
	if (/[MW]/.test(letter)) return 1.8;
	if (/[DGHOQÓĎ]/.test(letter)) return 1.6;
	if (/[mw]/.test(letter)) return 1.6;
	if (/[\sijlftIÍíť.,'-]/.test(letter)) return 0.55;
	return /[\p{Lu}&]/u.test(letter) ? 1.35 : 1;
}

function getTextWidth(text: string): number {
	return [...text].reduce(
		(width, letter) => width + getLetterWidth(letter),
		0,
	);
}

/** Widths of a business name that CSS divides by, so a sample site can set the name as large as it fits. */
export function getNameFit(
	name: string,
): Record<"--name-width" | "--widest-word", number> {
	const wordWidths = name.split(/\s+/).map(getTextWidth);
	return {
		"--name-width": Math.max(getTextWidth(name), 1),
		"--widest-word": Math.max(...wordWidths, 1),
	};
}
