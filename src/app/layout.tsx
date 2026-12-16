import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter } from "next/font/google";
import { openGraph, twitter } from "@/constants/metadata";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const title = "Tina Mai";
const description = "building the industrial research lab to make humans less fragile. previously biological machine learning and biodefense. CS @ Stanford.";

export const metadata: Metadata = {
	title: {
		default: title,
		template: `%s | ${title}`,
	},
	description: description,
	keywords: ["tina mai", "tina", "mai", "tinamai", "stanford", "startup", "founder", "design", "engineer", "builder", "machine learning", "ai", "computer science", "product design"],
	authors: [{ name: "Tina Mai" }],
	creator: "Tina Mai",
	publisher: "Tina Mai",
	formatDetection: {
		email: false,
		address: false,
		telephone: false,
	},
	openGraph,
	twitter,
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	icons: {
		icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png" }],
		apple: [{ url: "/apple-icon.png", type: "image/png" }],
	},
	metadataBase: new URL("https://tinabmai.com"),
	alternates: {
		canonical: "https://tinabmai.com",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={inter.className}>
				{children}
				<Analytics />
			</body>
		</html>
	);
}
