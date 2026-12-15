import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import ScrambleText from "./ScrambleText";

export default function BackToHome() {
	return (
		<>
			[ <ArrowLeftIcon className="inline h-3.5 w-3.5" /> <ScrambleText text="back to home" className="inline" /> ]
		</>
	);
}
