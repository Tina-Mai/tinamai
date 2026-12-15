import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { animations } from "@/constants";

// one row of a SectionPage
export default function Section({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
	return (
		<motion.div className="contents" variants={animations.itemVariants}>
			<p className="text-slate-500 italic">{label}</p>
			<div className={`flex flex-col pb-5 sm:pb-0 ${className}`.trim()}>{children}</div>
		</motion.div>
	);
}
