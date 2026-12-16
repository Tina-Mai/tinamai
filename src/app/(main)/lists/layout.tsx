import type { Metadata } from "next";

export const metadata: Metadata = { title: "Lists", alternates: { canonical: "/lists" } };

export default function ListsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return children;
}
