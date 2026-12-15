"use client";
import Home from "@/components/Home/Home";
import { generateStructuredData } from "@/app/structured-data";

export default function Index() {
	return (
		<>
			<Home />
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(generateStructuredData()),
				}}
			/>
		</>
	);
}
