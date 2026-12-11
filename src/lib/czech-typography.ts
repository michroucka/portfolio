const NO_BREAK_SPACE = " ";

// Czech typography keeps one-letter prepositions and conjunctions off the end of a line
// (ČSN 01 6910). The lookbehind does not consume the preceding space, so chains like
// "a v Plzni" bind both words.
const SINGLE_LETTER_WORD = /(?<=^|[\s(„"])([ksvzouai])[ \t\n]+/giu;

// Raw-text elements, comments and tags are matched first and kept as they are: rewriting
// them would change scripts (and their CSP hashes), styles, form values or attributes.
const HTML_TOKEN =
	/(<(script|style|textarea|pre)\b[\s\S]*?<\/\2>|<!--[\s\S]*?-->|<[^>]*>)|[^<]+/giu;

export function bindSingleLetterWords(text: string): string {
	return text.replace(SINGLE_LETTER_WORD, `$1${NO_BREAK_SPACE}`);
}

export function bindSingleLetterWordsInHtml(html: string): string {
	return html.replace(HTML_TOKEN, (token, untouched?: string) =>
		untouched ? token : bindSingleLetterWords(token),
	);
}
