export interface Keystroke {
	letter: string;
	/** Milliseconds from the start of the animation. */
	start: number;
	/** How long the cursor waits behind this letter. */
	duration: number;
}

/** The empty line with the cursor, before the first key is pressed. */
export const typingDelay = 600;

const spaceDuration = 48;
// Nobody types evenly. Fixed numbers instead of random ones keep every build the same.
const rhythm = [88, 34, 61, 27, 118, 42, 30, 74, 25, 52, 135, 38, 29];

/** Splits a text into letters, each with the time at which it is typed. */
export function getKeystrokes(text: string): Keystroke[] {
	let start = typingDelay;
	return [...text].map((letter, index) => {
		const keystroke = {
			letter,
			start,
			duration: /\s/.test(letter)
				? spaceDuration
				: rhythm[index % rhythm.length],
		};
		start += keystroke.duration;
		return keystroke;
	});
}

export function getTypingEnd(keystrokes: Keystroke[]): number {
	const last = keystrokes.at(-1);
	return last ? last.start + last.duration : typingDelay;
}
