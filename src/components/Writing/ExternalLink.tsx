import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@heroicons/react/24/solid";

export default function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
	return (
		<a href={href} target="_blank" rel="noopener noreferrer">
			<span className="link">{children}</span>
			<span className="whitespace-nowrap">
				&nbsp;
				<ArrowUpRightIcon className="inline h-3 w-3" />
			</span>
		</a>
	);
}
