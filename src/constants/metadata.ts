import type { Metadata } from "next";

export const openGraph = {
	siteName: "Tina Mai",
	type: "website",
	locale: "en_US",
	images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Tina Mai", type: "image/png" }],
} satisfies Metadata["openGraph"];

export const twitter = {
	card: "summary_large_image",
	images: [{ url: "/twitter-image.png", width: 1200, height: 630, alt: "Tina Mai", type: "image/png" }],
} satisfies Metadata["twitter"];
