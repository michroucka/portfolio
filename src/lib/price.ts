import type { Locale } from "../i18n";
import type { PriceRange } from "./estimate";

function priceFormat(locale: Locale): Intl.NumberFormat {
	return new Intl.NumberFormat(locale, {
		style: "currency",
		currency: "CZK",
		maximumFractionDigits: 0,
	});
}

export function formatPrice(amount: number, locale: Locale): string {
	return priceFormat(locale).format(amount);
}

export function formatPriceRange(
	{ from, to }: PriceRange,
	locale: Locale,
): string {
	return priceFormat(locale).formatRange(from, to);
}
