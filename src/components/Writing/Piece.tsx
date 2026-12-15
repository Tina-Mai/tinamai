import { motion } from "framer-motion";
import { animations } from "@/constants";
import Link from "@/components/Global/Link";
import type { WritingPiece } from "@/constants/writing";

export default function Piece({ title, subtitle, year, publication, link }: WritingPiece) {
	const meta = [year, publication].filter(Boolean).join(" in ");

	return (
		<motion.div variants={animations.itemVariants} className="space-y-1">
			{link ? <Link text={title} href={link} /> : <p>{title}</p>}
			{subtitle && <p className="text-slate-500">{subtitle}</p>}
			{meta && <p className="text-slate-500 italic">{meta}</p>}
		</motion.div>
	);
}
