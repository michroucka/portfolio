import { defineMiddleware } from "astro:middleware";
import { bindSingleLetterWordsInHtml } from "./lib/czech-typography";

// Runs once per page at build time (pages are prerendered), so every Czech text gets the
// typography fix whether it comes from the dictionaries, content collections or MDX.
export const onRequest = defineMiddleware(async (context, next) => {
	const response = await next();
	const isHtml = response.headers
		.get("content-type")
		?.startsWith("text/html");
	if (context.currentLocale !== "cs" || !isHtml) return response;

	const html = await response.text();
	return new Response(bindSingleLetterWordsInHtml(html), {
		status: response.status,
		statusText: response.statusText,
		headers: response.headers,
	});
});
