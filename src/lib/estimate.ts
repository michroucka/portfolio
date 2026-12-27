export interface Surcharge {
	price: number;
	pricePerSubpage: number;
}

export interface EstimateInput {
	basePrice: number;
	pageCount: number;
	surcharges: Surcharge[];
}

export interface PriceRange {
	from: number;
	to: number;
}

export const MAX_PAGE_COUNT = 10;

export const RESERVE_PERCENT = 30;
const ROUNDING_STEP = 500;

function calculateTotal({
	basePrice,
	pageCount,
	surcharges,
}: EstimateInput): number {
	// The first page is part of the base price.
	const subpageCount = pageCount - 1;
	return surcharges.reduce(
		(total, { price, pricePerSubpage }) =>
			total + price + pricePerSubpage * subpageCount,
		basePrice,
	);
}

export function estimatePriceRange(input: EstimateInput): PriceRange {
	const total = calculateTotal(input);
	const roundedDown = Math.floor(total / ROUNDING_STEP) * ROUNDING_STEP;
	// Integer arithmetic: total * 1.3 could land just above a step and round up to the next one.
	const withReserve = (total * (100 + RESERVE_PERCENT)) / 100;

	return {
		// Never below the "from" price the visitor saw on the service card.
		from: Math.max(roundedDown, input.basePrice),
		to: Math.ceil(withReserve / ROUNDING_STEP) * ROUNDING_STEP,
	};
}
