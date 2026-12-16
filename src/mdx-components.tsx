import type { MDXComponents } from "mdx/types";
import { ArrowUpIcon } from "@heroicons/react/24/solid";
import Break from "@/components/Writing/Break";
import Figure from "@/components/Writing/Figure";
import ExternalLink from "@/components/Writing/ExternalLink";

export function useMDXComponents(components: MDXComponents): MDXComponents {
	return {
		hr: Break,
		a: ({ href = "", children, ...props }) => {
			if ("data-footnote-backref" in props) {
				return (
					<a href={href} {...props}>
						[<ArrowUpIcon />]
					</a>
				);
			}
			if (href.startsWith("#")) {
				return (
					<a href={href} {...props}>
						{children}
					</a>
				);
			}
			return <ExternalLink href={href}>{children}</ExternalLink>;
		},
		Figure,
		...components,
	};
}
