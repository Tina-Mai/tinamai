export interface WritingPiece {
	title: string;
	subtitle?: string;
	year?: string;
	publication?: string;
	link?: string;
}

export interface WritingSection {
	title: string;
	pieces: WritingPiece[];
}

export const writing: WritingSection[] = [
	{
		title: "essays",
		pieces: [
			{
				title: "Tuesday Afternoon in a Future that Works",
				subtitle: "Practice writing manifestos",
				year: "2026",
				link: "/writing/future-that-works",
			},
			{
				title: "Civilizations that Self-Destruct",
				subtitle: "Musings on society's endgames in Mérida, Mexico",
				year: "2026",
			},
			{
				title: "Chaos Theory",
				subtitle: "Or: On Modern Serendipity, Tech Twitter, and Luck as Agency",
				year: "2024",
				publication: "Kernel Magazine",
				link: "https://www.kernelmag.io/4/chaos",
			},
		],
	},
	{
		title: "drafts",
		pieces: [
			{
				title: "On memory, documenting life, etc.",
				subtitle: "“We look at the world once, in childhood. / The rest is memory.” – Louise Gluck, “Nostos”",
			},
		],
	},
];
