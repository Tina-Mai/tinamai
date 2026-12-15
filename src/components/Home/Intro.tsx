import React from "react";
import Image from "next/image";
import ScrambleText from "../Global/ScrambleText";
import { socials, animations } from "../../constants";
import { motion } from "framer-motion";
import Link from "../Global/Link";
import nameLogo from "../../assets/name.svg";

const linkGroups = [
	{
		title: "ON HERE",
		links: [
			{ name: "writing", url: "/writing" },
			{ name: "lists", url: "/lists" },
			{ name: "35mm", url: "/35mm" },
		],
	},
	{ title: "ELSEWHERE", links: socials },
];

const Intro = () => {
	return (
		<div className="space-y-10">
			<Image src={nameLogo} alt="tina mai" height={31} width={171} quality={85} />
			<ScrambleText text="deriving how to make humans less fragile." settings={{ speed: 0.5 }} />

			<motion.div animate={{ opacity: 1, x: 0 }}>
				<motion.ul variants={animations.containerVariants} initial="hidden" animate="show" className="space-y-10">
					<motion.li variants={animations.itemVariants} className="body">
						<ScrambleText text="tinamai@stanford.edu" />
					</motion.li>
					<motion.li variants={animations.itemVariants}>
						<Image src="/profile.jpg" alt="Tina Mai" height={180} width={135} quality={85} priority={true} itemProp="image" />
					</motion.li>

					<li className="grid grid-cols-2 sm:grid-cols-1 gap-10">
						{linkGroups.map(({ title, links }) => (
							<div key={title} className="space-y-3">
								<motion.div variants={animations.itemVariants}>
									<ScrambleText text={title} />
								</motion.div>
								<ul>
									{links.map(({ name, url }) => (
										<motion.li variants={animations.itemVariants} key={name}>
											<Link text={name} href={url} className="space-x-1" />
										</motion.li>
									))}
								</ul>
							</div>
						))}
					</li>
				</motion.ul>
			</motion.div>
		</div>
	);
};

export default Intro;
