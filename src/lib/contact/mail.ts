import type { ContactInput } from "./schema";

export interface ContactEmail {
	from: string;
	to: string;
	replyTo: string;
	subject: string;
	text: string;
}

// Structurally matches `resend.emails`, so tests can pass a fake without the SDK.
export interface EmailClient {
	send(
		email: ContactEmail,
		options?: { signal?: AbortSignal },
	): Promise<{ error: unknown }>;
}

// Well below the Vercel Function limit, so a hanging Resend still leaves time to
// answer the visitor with the email fallback (same reasoning as the Turnstile timeout).
export const EMAIL_TIMEOUT_MS = 8000;

export interface ContactEmailAddresses {
	from: string;
	to: string;
}

export type SendResult = { ok: true } | { ok: false };

// The links are hidden in the form until the visitor asks for the design, so without it they
// are only a leftover.
function designDetails(inquiry: ContactInput): (string | undefined)[] {
	if (!inquiry.wantsDesign) return [];
	return [
		"Chce návrh úvodní stránky zdarma",
		inquiry.currentWebsite && `Současný web: ${inquiry.currentWebsite}`,
		inquiry.likedWebsites && `Líbí se: ${inquiry.likedWebsites}`,
	];
}

// Plain text only: the visitor's input never ends up in HTML markup.
export function buildContactEmail(
	inquiry: ContactInput,
	serviceLabel: string,
	addresses: ContactEmailAddresses,
): ContactEmail {
	const details = [
		`Jméno: ${inquiry.name}`,
		`E-mail: ${inquiry.email}`,
		inquiry.phone && `Telefon: ${inquiry.phone}`,
		`Služba: ${serviceLabel}`,
		...designDetails(inquiry),
	].filter(Boolean);

	return {
		...addresses,
		replyTo: inquiry.email,
		subject: `Poptávka z webu: ${inquiry.name} – ${serviceLabel}`,
		text: `${details.join("\n")}\n\n${inquiry.message}`,
	};
}

// The error is logged for the server only; the caller gets no detail it could
// leak into the page.
export async function sendContactEmail(
	client: EmailClient,
	email: ContactEmail,
): Promise<SendResult> {
	try {
		const { error } = await client.send(email, {
			signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
		});
		if (error) {
			console.error("Resend rejected the contact email", error);
			return { ok: false };
		}
		return { ok: true };
	} catch (error) {
		console.error("Sending the contact email failed", error);
		return { ok: false };
	}
}
