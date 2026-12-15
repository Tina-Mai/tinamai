import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { animations } from "@/constants";
import BackToHome from "./BackToHome";
import ScrambleText from "./ScrambleText";

// shared shell for pages like /lists and /writing
export default function SectionPage({
	title,
	delay = animations.containerVariants.show.transition.delayChildren,
	footer,
	children,
}: {
	title: string;
	delay?: number;
	footer?: ReactNode;
	children: ReactNode;
}) {
	const sections = {
		hidden: { opacity: 0 },
		show: { opacity: 1, transition: { delayChildren: delay, staggerChildren: 0.1 } },
	};

	return (
		<div className="flex flex-col items-start font-mono text-sm">
			<motion.a href="/" className="body pb-7" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
				<BackToHome />
			</motion.a>
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0 }} className="pb-10">
				<ScrambleText text={title} settings={{ speed: 1, tick: 5 }} />
			</motion.div>
			<motion.div className="grid sm:grid-cols-[65px_1fr] gap-x-10 sm:gap-y-10 gap-y-5" variants={sections} initial="hidden" animate="show">
				{children}
			</motion.div>
			{footer && (
				<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }} className="pt-10">
					{footer}
				</motion.div>
			)}
		</div>
	);
}
