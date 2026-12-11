/** Personalised training + nutrition PDF — primary commercial offer. */

export const PDF_OFFER_PRICE_AUD = 4.99;
export const PDF_OFFER_PRICE_LABEL = '$4.99';
export const PDF_OFFER_CURRENCY = 'AUD';

/** Single primary CTA verb — reuse everywhere gold. */
export const PDF_CTA_LABEL = `BUILD MY PLAN — ${PDF_OFFER_PRICE_LABEL}`;

export const PDF_OFFER_NAME = 'The Personalised Yeh Bro Training & Nutrition Plan';

export const PDF_UNLOCK_STORAGE_KEY = 'yehbro-pdf-unlock-v1';

/** Post-purchase / print view — new funnel surface (engines reused under the hood). */
export const PDF_PLAN_HREF = '/plan';

/**
 * Optional accountability coaching — checkout upsell only.
 * Never a competing gold CTA in the hero / scroll story.
 */
export const COACHING_UPSELL = {
	name: 'Personalised accountability coaching',
	blurb:
		'The PDF is yours to run. If the week still slips when nobody looks at the log, coaching adds check-ins and adjustments for the block. Optional.',
	weeklyAud: 150,
	paidInFullWeeklyAud: 110,
	weeks: 12,
} as const;

export const COACHING_WEEKLY_LABEL = `$${COACHING_UPSELL.weeklyAud}/week`;
export const COACHING_PAID_IN_FULL_WEEKLY_LABEL = `$${COACHING_UPSELL.paidInFullWeeklyAud}/week`;
export const COACHING_PAID_IN_FULL_TOTAL_AUD =
	COACHING_UPSELL.paidInFullWeeklyAud * COACHING_UPSELL.weeks;
export const COACHING_PAID_IN_FULL_TOTAL_LABEL = `$${COACHING_PAID_IN_FULL_TOTAL_AUD}`;

/** Cloudflare / Stripe secrets required for live checkout (never invent values). */
export const PDF_CHECKOUT_REQUIRED_SECRETS = [
	'STRIPE_SECRET_KEY',
	'STRIPE_PRICE_ID_PDF_AUD',
	'STRIPE_PRICE_ID_COACHING_WEEKLY_AUD',
	'STRIPE_PRICE_ID_COACHING_12WK_AUD',
] as const;
