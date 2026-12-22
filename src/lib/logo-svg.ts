export function removeTitleAndAttributes(svg: string): string {
	return svg
		.replace(/<title[^>]*>[^<]*<\/title>/, "")
		.replace(/\s(?:width|height|role|aria-labelledby)="[^"]*"/g, "");
}

type ViewBox = { x: number; y: number; width: number; height: number };

function parseViewBox(svg: string): ViewBox {
	const value = svg.match(/viewBox="([^"]+)"/)?.[1];
	const [x, y, width, height, ...rest] = (value ?? "")
		.trim()
		.split(/\s+/)
		.map(Number);

	if (
		x === undefined ||
		y === undefined ||
		width === undefined ||
		height === undefined ||
		rest.length > 0 ||
		[x, y, width, height].some(Number.isNaN)
	) {
		throw new Error(`Logo SVG has a missing or invalid viewBox: ${value}`);
	}

	return { x, y, width, height };
}

function setViewBox(svg: string, { x, y, width, height }: ViewBox): string {
	const value = [x, y, width, height]
		.map((number) => Number(number.toFixed(2)))
		.join(" ");

	return svg.replace(/viewBox="[^"]+"/, `viewBox="${value}"`);
}

// The brand SVGs include a protective zone of one dot diameter (brand/source/build_final.py).
// Cropping it from the viewBox makes the logo edge the artwork edge, so it aligns with the layout
// at any width. The layout padding has to provide the protective zone instead.
export function cropProtectiveZone(svg: string): string {
	const { x, y, width, height } = parseViewBox(svg);
	const padding = 2 * findDotRadius(svg);

	return setViewBox(svg, {
		x: x + padding,
		y: y + padding,
		width: width - 2 * padding,
		height: height - 2 * padding,
	});
}

function findDotRadius(svg: string): number {
	const r = Number(svg.match(/<circle\s[^>]*\sr="([^"]+)"/)?.[1]);

	if (Number.isNaN(r)) {
		throw new Error("Logo SVG is missing the dot circle");
	}

	return r;
}

type LogoSymbol = { width: number; height: number; symbol: string };

// The logo appears three times on every page (header, mobile menu, footer), so its paths are
// written once as a <symbol> and each place only references it with <use>.
export function toLogoSymbol(svg: string, id: string): LogoSymbol {
	const cropped = cropProtectiveZone(removeTitleAndAttributes(svg));
	const { width, height } = parseViewBox(cropped);

	return {
		width,
		height,
		symbol: cropped
			.replace(
				/<svg[^>]*?(viewBox="[^"]+")[^>]*>/,
				`<symbol id="${id}" $1>`,
			)
			.replace("</svg>", "</symbol>"),
	};
}
