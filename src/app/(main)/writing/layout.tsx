import type { Metadata } from "next";

export const metadata: Metadata = { title: "Writing", alternates: { canonical: "/writing" } };

export default function WritingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return children;
}
