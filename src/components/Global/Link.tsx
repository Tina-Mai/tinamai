import React from "react";
import ScrambleText from "./ScrambleText";
import { ArrowUpRightIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

// the arrow is drawn out of flow, centered on a zero-height box aligned like an inline icon (align-middle),
// because Safari may wrap after any inline image and strand punctuation that follows the link
const arrow = (
	<span className="whitespace-nowrap">
		&nbsp;
		<span className="relative pl-3.5 align-middle text-[0px] leading-[0]">
			<ArrowUpRightIcon className="absolute left-0 top-0 h-3.5 w-3.5 -translate-y-1/2" />
		</span>
	</span>
);

const CustomLink = ({ text, href, className }: { text: string; href: string; className?: string }) => {
	const isInternalLink = href.startsWith("/");

	if (isInternalLink) {
		return (
			<Link href={href} className={`${className} inline`}>
				<ScrambleText text={text} className="inline link" />
				{arrow}
			</Link>
		);
	}

	return (
		<a href={href} target="_blank" rel="noopener noreferrer" className={`${className} inline`}>
			<ScrambleText text={text} className="inline link" />
			{arrow}
		</a>
	);
};

export default CustomLink;
