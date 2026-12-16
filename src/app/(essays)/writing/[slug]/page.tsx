import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import type { Metadata } from "next";
import Essay, { type EssayMeta } from "@/components/Writing/Essay";

type Props = { params: { slug: string } };

const load = (slug: string): Promise<{ default: ComponentType; meta: EssayMeta }> => import(`@/content/writing/${slug}.mdx`);

export const dynamicParams = false;

export function generateStaticParams() {
	return fs
		.readdirSync(path.join(process.cwd(), "src/content/writing"))
		.filter((file) => file.endsWith(".mdx"))
		.map((file) => ({ slug: file.replace(/\.mdx$/, "") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { meta } = await load(params.slug);
	return { title: meta.title, description: meta.subtitle };
}

export default async function EssayPage({ params }: Props) {
	const { default: Content, meta } = await load(params.slug);
	return (
		<Essay {...meta}>
			<Content />
		</Essay>
	);
}
