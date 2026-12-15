"use client";
import SectionPage from "@/components/Global/SectionPage";
import Section from "@/components/Global/Section";
import Piece from "@/components/Writing/Piece";
import { writing } from "@/constants/writing";

export default function Writing() {
	return (
		<SectionPage title="SELECTED WRITING" delay={0.75}>
			{writing.map((section) => (
				<Section key={section.title} label={section.title} className="gap-5">
					{section.pieces.map((piece) => (
						<Piece key={piece.title} {...piece} />
					))}
				</Section>
			))}
		</SectionPage>
	);
}
