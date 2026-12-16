import { Fragment } from "react";
import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import ScrambleText from "./ScrambleText";

export default function Breadcrumb({ trail }: { trail: { text: string; href: string }[] }) {
	return (
		<nav aria-label="Breadcrumb" className="body">
			[{" "}
			{trail.map(({ text, href }, i) => (
				<Fragment key={href}>
					{i > 0 && (
						<>
							{" "}
							<span className="text-zinc-400">/</span>{" "}
						</>
					)}
					<a href={href}>
						{i === 0 && (
							<>
								<ArrowLeftIcon className="inline h-3.5 w-3.5" />{" "}
							</>
						)}
						<ScrambleText text={text} className="inline" />
					</a>
				</Fragment>
			))}{" "}
			]
		</nav>
	);
}
