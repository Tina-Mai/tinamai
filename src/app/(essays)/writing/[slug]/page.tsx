import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";
import type { Metadata } from "next";
import Essay, { type EssayMeta } from "@/components/Writing/Essay";
import { openGraph, twitter } from "@/constants/metadata";

type Props = { params: { slug: string } };

const load = (slug: string): Promise<{ default: ComponentType; meta: EssayMeta }> => import(`@/content/writing/${slug}.mdx`);

export const dynamicParams = false;

export function generateStaticParams() {
	return fs
		.readdirSync(path.join(process.cwd(), "src/content/writing"))
		.filter((file) => file.endsWith(".mdx"))
		.map((file) => ({ slug: file.replace(/\.mdx$/, "") }));
}

const previewImage = ({ src, alt }: NonNullable<EssayMeta["cover"]>) => {
	const scale = Math.min(1, 1200 / src.width);
	return { url: `/_next/image?url=${encodeURIComponent(src.src)}&w=1200&q=75`, width: Math.round(src.width * scale), height: Math.round(src.height * scale), alt };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { meta } = await load(params.slug);
	const images = meta.cover && [previewImage(meta.cover)];
	return {
		title: meta.title,
		...(meta.subtitle && { description: meta.subtitle }),
		alternates: { canonical: `/writing/${params.slug}` },
		...(images && { openGraph: { ...openGraph, images }, twitter: { ...twitter, images } }),
	};
}

export default async function EssayPage({ params }: Props) {
	const { default: Content, meta } = await load(params.slug);
	return (
		<Essay {...meta}>
			<Content />
		</Essay>
	);
}
