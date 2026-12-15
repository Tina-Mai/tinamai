"use client";
import Link from "@/components/Global/Link";
import SectionPage from "@/components/Global/SectionPage";
import Section from "@/components/Global/Section";
import { lists } from "@/constants/lists";
import { motion } from "framer-motion";
import { animations } from "@/constants";

export default function Lists() {
	return (
		<SectionPage
			title="FAVORITES I'VE COLLECTED THROUGH 21 YEARS OF LIVING"
			footer={<Link text="send me recs!" href="mailto:tinamai@stanford.edu?subject=things%20i%20love%20that%20you%20should%20check%20out%20too%20:)" />}
		>
			{lists.map((section) => (
				<Section key={section.title} label={section.title}>
					{section.items.map((item, itemIndex) => (
						<motion.div key={itemIndex} variants={animations.itemVariants}>
							{item.link ? <Link text={item.text} href={item.link} /> : item.text}
						</motion.div>
					))}
				</Section>
			))}
		</SectionPage>
	);
}
