/**
 * Five-pillar IA for Yeh Bro lifestyle brand.
 * Product routes (/start-here, /food-bro, …) stay canonical; pillars are hubs.
 */

export interface PillarLink {
	href: string;
	label: string;
	blurb: string;
}

export interface Pillar {
	id: 'train' | 'fuel' | 'recover' | 'culture' | 'shop';
	label: string;
	href: string;
	/** Short card line for homepage / nav context */
	tagline: string;
	/** Hub page lede */
	lede: string;
	links: PillarLink[];
}

export const PILLARS: Pillar[] = [
	{
		id: 'train',
		label: 'Train',
		href: '/train',
		tagline: 'A split you can still run in week eight.',
		lede: 'You want to get stronger. A new program every Monday is why the logbook stays short. Pick a split, add load or reps, and tick the week off.',
		links: [
			{
				href: '/start-here',
				label: 'Yeh Bro System',
				blurb: 'Five phases, foundation through recovery. Free. No signup. You do the weeks.',
			},
			{
				href: '/start-here/training',
				label: 'Training templates',
				blurb: '3-day PPL or 4-day PPLU — sets, reps, and when the load goes up.',
			},
			{
				href: '/start-here/weekly',
				label: 'Weekly checklist',
				blurb: 'Sessions, steps, sleep, weigh-ins. Tick what you actually did.',
			},
			{
				href: '/blog#training',
				label: 'Training guides',
				blurb: 'When the bar sticks: overload, deloads, warmups, and which program to keep.',
			},
		],
	},
	{
		id: 'fuel',
		label: 'Fuel',
		href: '/fuel',
		tagline: 'A number for the cut, the hold, or the lean bulk.',
		lede: '“Eat better” never moved the scale. Food Bro turns your stats into calories, protein, and a day you can shop for.',
		links: [
			{
				href: '/food-bro',
				label: 'Food Bro',
				blurb: 'Your calories, then a training day, a rest day, or a diet break — and a PDF.',
			},
			{
				href: '/food-bro/shopping',
				label: 'Weekly shopping list',
				blurb: 'Woolworths weights on your phone, for a training week or a flat week.',
			},
			{
				href: '/food',
				label: 'Food hub',
				blurb: 'Protein, cutting, and lean bulk — read them when the calculator raises a question.',
			},
			{
				href: '/blog#creatine',
				label: 'Supplements literacy',
				blurb: 'Creatine, protein, pre. The label and the scoop, not the ad.',
			},
		],
	},
	{
		id: 'recover',
		label: 'Recover',
		href: '/recover',
		tagline: 'Sleep and a quieter week, before the joints complain.',
		lede: 'The bar stalls and the first instinct is more sets. Often the missing piece is a 7–9 hour window, daily steps, and a week with less volume.',
		links: [
			{
				href: '/start-here/weekly',
				label: 'Weekly checklist',
				blurb: 'Sleep and steps get a tick, the same as the session.',
			},
			{
				href: '/blog/sleep-for-lifters',
				label: 'Sleep for lifters',
				blurb: 'Protect a window before you add another set.',
			},
			{
				href: '/blog/deload-week',
				label: 'Deload week',
				blurb: 'When to pull volume, and how you come back without starting over.',
			},
			{
				href: '/blog#recovery',
				label: 'Recovery guides',
				blurb: 'Rest days, stress, walking — the work that keeps the next session honest.',
			},
		],
	},
	{
		id: 'culture',
		label: 'Culture',
		href: '/culture',
		tagline: 'The scene, named. Education only. Not day one.',
		lede: 'You hear the forum version first. These pages name risks, bloodwork, and legality. Yeh Bro does not source gear, and this is not where a beginner starts.',
		links: [
			{
				href: '/blog/bodybuilding-culture-education',
				label: 'Bodybuilding culture',
				blurb: 'How the scene actually works, without the forum performance.',
			},
			{
				href: '/blog/ped-harm-reduction-australia',
				label: 'PED harm reduction',
				blurb: 'Risks, bloodwork, legality. Education. Not a source and not a protocol.',
			},
			{
				href: '/blog/bloodwork-for-lifters',
				label: 'Bloodwork for lifters',
				blurb: 'What to raise with a clinician. Not a protocol from this site.',
			},
			{
				href: '/blog#culture',
				label: 'Culture guides',
				blurb: 'Natural standards, media literacy, contest shape versus health.',
			},
		],
	},
	{
		id: 'shop',
		label: 'Shop',
		href: '/shop',
		tagline: 'The floor kit is not on the shelf yet.',
		lede: 'You want the tee, the can, the straps. Nothing is for sale yet — no invented products, no invented prices. Train and eat in the system until the drop.',
		links: [
			{
				href: '/shop',
				label: 'Shop Coming Soon',
				blurb: 'Apparel, legal sports nutrition, energy drinks, gym accessories. Not open.',
			},
			{
				href: 'https://www.instagram.com/theyehbro/',
				label: '@theyehbro',
				blurb: 'When something drops, Instagram hears it first.',
			},
		],
	},
];

/** Primary nav order (About sits after pillars). */
export const NAV_PILLARS = PILLARS.map(({ label, href }) => ({ label, href }));

export function getPillar(id: Pillar['id']): Pillar {
	const pillar = PILLARS.find((p) => p.id === id);
	if (!pillar) throw new Error(`Unknown pillar: ${id}`);
	return pillar;
}
