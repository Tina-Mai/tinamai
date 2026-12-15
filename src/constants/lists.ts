interface ListItem {
	text: string;
	link?: string;
}

interface ListSection {
	title: string;
	items: ListItem[];
}

// TODO: ideas: fonts, hardware (film camera, macbook pro, airpods, wearbles like Oura Ring, etc.)

export const lists: ListSection[] = [
	{
		title: "films",
		items: [{ text: "Interstellar" }, { text: "Inception" }, { text: "The Imitation Game" }, { text: "Arrival" }, { text: "Spirited Away" }, { text: "Iron Man" }],
	},
	{
		title: "books",
		items: [
			{ text: "The Three-Body Problem (Cixin Liu)" },
			{ text: "Stories of Your Life and Others (Ted Chiang)" },
			{ text: "The Body (Bill Bryson)" },
			{ text: "Dune (Frank Herbert)" },
			{ text: "The Great Gatsby (F. Scott Fitzgerald)" },
			{ text: "The Opposite of Loneliness (Marina Keegan)" },
			{ text: "Ready Player One (Ernest Cline)" },
			{ text: "When Breath Becomes Air (Paul Kalanithi)" },
			{ text: "Tomorrow, and Tomorrow, and Tomorrow (Gabrielle Zevin)" },
		],
	},
	{
		title: "shortform (essays & stories)",
		items: [
			{ text: '"Meditations on Moloch" (Scott Alexander)' },
			{ text: '"Tenth of December" (George Saunders)' },
			{ text: '"This is Water" (David Foster Wallace)' },
			{ text: '"The Paper Menagerie" (Ken Liu)' },
			{ text: '"The Last Question" (Isaac Asimov)' },
			{ text: '"Principles" (Nabeel S. Qureshi)' },
			{ text: '"Childhoods of Exceptional People" (Henrik Karlsson)' },
		],
	},
	{
		title: "goods",
		items: [
			{ text: "Nikon Lite Touch Zoom 70ws (film point & shoot)" },
			{ text: "Fortum & Mason loose leaf tea" },
			{ text: "LEUCHTTURM1917 A5 dotted notebook" },
			{ text: "Dune Imperium board game" },
			{ text: "Pilot Birdy Switch multi pen(cil)" },
			{ text: "Subscription to the Paris Review" },
		],
	},
	{
		title: "places in sf",
		items: [
			{ text: "Tunnel Tops (w/ coffee from Il Parco), Presidio" },
			{ text: "Imperial Tea Court, Embarcadero" },
			{ text: "Black Bird Bookstore and Cafe, Outer Sunset" },
			{ text: "Louise M. Davies Symphony Hall, Civic Center" },
			{ text: "TBD Izayaka, Union Square" },
			{ text: "Soon and Soon, Chinatown" },
			{ text: "The Interval, Fort Mason" },
			{ text: "Hog Island Oyster Co., Embarcadero" },
		],
	},
	// {
	// 	title: "places at/around stanford",
	// 	items: [
	// 		{ text: "CoHo jazz nights" },
	// 		{ text: "late night at On Call Café" },
	// 		{ text: "picking up a book at Kepler's" },
	// 		{ text: "climbing the roof of Mem Aud" },
	// 		{ text: "strolling University Ave & getting Salt & Straw" },
	// 		{ text: "ordering Zareen's" },
	// 		{ text: "locking in at Gates" },
	// 	],
	// },
	{
		title: "places in nyc",
		items: [
			{ text: "McNally Jackson Books, SoHo" },
			{ text: "Bathhouse, Flatiron" },
			{ text: "Uluh, East Village" },
			{ text: "Antidote, Williamsburg" },
			{ text: "Hex & Co., Greenwich" },
			{ text: "UOVO, NoMad" },
			{ text: "Spot Dessert Bar, East Village" },
		],
	},
	// {
	// 	title: "journals, blogs, etc.",
	// 	items: [
	// 		{ text: "Escaping Flatland (Henrik Karlsson)" },
	// 		{ text: "Works in Progress (Stripe Press)" },
	// 		{ text: "Kernel Magazine (Reboot)" },
	// 		{ text: "Gwern.net (Gwern Branwen)" },
	// 		{ text: "Asimov Press" },
	// 		{ text: "Asterisk Magazine" },
	// 		{ text: "The Sephist (Linus Lee)" },
	// 	],
	// },
	// {
	// 	title: "personal software",
	// 	items: [{ text: "Arc Browser" }, { text: "Cursor" }, { text: "Notion" }, { text: "Figma" }, { text: "Warp" }, { text: "Raycast" }, { text: "Retro" }, { text: "Linear" }],
	// },
	// {
	// 	title: "hardware",
	// 	items: [{ text: "Olympus Mju Zoom 140 (film camera)" }, { text: "Kodak Portra 400 35mm film" }, { text: "WHOOP 5.0 (health wearable)" }, { text: 'Macbook Pro 14" M5' }],
	// },
	{
		title: "favorite of all time :)",
		items: [{ text: "Mason Wang", link: "https://masonjwang.com" }],
	},
];
