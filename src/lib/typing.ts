export interface Keystroke {
	letter: string;
	/** Milliseconds from the start of the animation. */
	start: number;
	/** How long the cursor waits behind this letter. */
	duration: number;
}

/** The empty line with the cursor, before the first key is pressed. */
export const typingDelay = 600;

const wordPause = 50;
// Nobody types evenly. Fixed numbers instead of random ones keep every build the same.
const rhythm = [62, 41, 55, 38, 70, 46, 34, 58, 44, 76, 39];

/** Splits a text into letters, each with the time at which it is typed. */
export function getKeystrokes(text: string): Keystroke[] {
	let start = typingDelay;
	return [...text].map((letter, index) => {
		const pause = /\s/.test(letter) ? wordPause : 0;
		const keystroke = {
			letter,
			start,
			duration: rhythm[index % rhythm.length] + pause,
		};
		start += keystroke.duration;
		return keystroke;
	});
}

export function getTypingEnd(keystrokes: Keystroke[]): number {
	const last = keystrokes.at(-1);
	return last ? last.start + last.duration : typingDelay;
}
