import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { animations } from "@/constants";
import ScrambleText from "@/components/Global/ScrambleText";

// one home page column
export default function HomeSection({ title, settings, items }: { title: string; settings: { speed: number; tick: number }; items: ComponentType[] }) {
	return (
		<div className="body max-w-xs sm:pt-5">
			<ScrambleText text={title} settings={settings} className="hidden sm:block h-5" />
			{/* -mr-4 lets the divider skip the layout's extra mobile right padding (pr-12 vs p-8) */}
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} className="sm:hidden -mr-4 border-t border-slate-500/50 pt-3">
				<ScrambleText text={title} settings={settings} />
			</motion.div>
			<motion.ul variants={animations.containerVariants} initial="hidden" animate="show" className="mt-5 space-y-5">
				{items.map((Item, index) => (
					<Item key={index} />
				))}
			</motion.ul>
		</div>
	);
}
