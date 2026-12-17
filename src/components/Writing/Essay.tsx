"use client";
import type { ReactNode } from "react";
import type { StaticImageData } from "next/image";
import { motion, type Variants } from "framer-motion";
import { Newsreader } from "next/font/google";
import ArrowLabel from "@/components/Global/ArrowLabel";
import Breadcrumb from "@/components/Global/Breadcrumb";
import ExternalLink from "./ExternalLink";
import Figure from "./Figure";

export type EssayProps = {
	title: string;
	subtitle?: string;
	date: string;
	publication?: { name: string; href: string };
	cover?: { src: StaticImageData; alt: string; caption?: ReactNode };
	footer?: ReactNode;
	children: ReactNode;
};

export type EssayMeta = Omit<EssayProps, "children">;

const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], adjustFontFallback: false, fallback: ["Georgia", "serif"] });

const sequence: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const drop: Variants = { hidden: { opacity: 0, y: -12 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } };

export default function Essay({ title, subtitle, date, publication, cover, footer, children }: EssayProps) {
	// relative makes the article a WebKit "selection root", so Safari's highlight stops at the column instead of the window edge
	return (
		<motion.article variants={sequence} initial="hidden" animate="show" className={`${serif.className} relative max-w-[34rem] text-[18px]`}>
			<motion.div variants={drop} className="pb-8">
				<Breadcrumb
					trail={[
						{ text: "home", href: "/" },
						{ text: "writing", href: "/writing" },
					]}
				/>
			</motion.div>

			<motion.header variants={drop} className="tracking-[-0.015em]">
				<h1 className="text-[26px] leading-snug">{title}</h1>
				{subtitle && <p className="pt-1 italic text-zinc-500">{subtitle}</p>}
				<div className="space-y-0.5 pt-4 text-zinc-500">
					<p className="body uppercase">Tina Mai</p>
					<p className="body uppercase">{date}</p>
					{publication && (
						<p className="body">
							First published in <ExternalLink href={publication.href}>{publication.name}</ExternalLink>
						</p>
					)}
				</div>
			</motion.header>

			{cover && (
				<motion.div variants={drop} className="pt-8">
					<Figure {...cover} priority />
				</motion.div>
			)}

			<motion.div variants={drop} className="essay-body pt-8">
				{children}
			</motion.div>

			{footer && <footer className="body space-y-6 pt-16 text-zinc-500">{footer}</footer>}

			<button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="body pt-16">
				<ArrowLabel arrow="up" text="top" />
			</button>
		</motion.article>
	);
}
