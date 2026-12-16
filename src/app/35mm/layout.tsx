import type { Metadata } from "next";

export const metadata: Metadata = { title: "35mm", alternates: { canonical: "/35mm" } };

export default function FilmLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return children;
}
