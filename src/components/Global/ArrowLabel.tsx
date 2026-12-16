import { ArrowLeftIcon, ArrowUpIcon } from "@heroicons/react/24/solid";
import ScrambleText from "./ScrambleText";

const icons = { left: ArrowLeftIcon, up: ArrowUpIcon };

// bracketed nav label
export default function ArrowLabel({ arrow, text }: { arrow: keyof typeof icons; text: string }) {
	const Icon = icons[arrow];
	return (
		<>
			[ <Icon className="inline h-3.5 w-3.5" /> <ScrambleText text={text} className="inline" /> ]
		</>
	);
}
