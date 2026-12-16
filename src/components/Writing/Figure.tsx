import type { CSSProperties, ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";

export default function Figure({ src, alt, caption, priority = false }: { src: StaticImageData; alt: string; caption?: ReactNode; priority?: boolean }) {
	const ratio = src.width / src.height;
	const widthFactor = ratio * Math.min(Math.max(ratio, 1), 1.4);
	const cropOnMobile = ratio > 1.5;

	return (
		<figure
			className="-mx-2 w-[calc(100%+1rem)] sm:mx-0 sm:w-[var(--figure-w)]"
			style={{ "--figure-w": `min(100%, calc(min(50vh, 24rem) * ${widthFactor.toFixed(3)}))` } as CSSProperties}
		>
			<div className="bg-[var(--mat)] p-2 sm:p-2.5">
				<Image
					src={src}
					alt={alt}
					priority={priority}
					sizes={`(min-width: 768px) 600px, ${cropOnMobile ? Math.ceil((100 * ratio) / 1.5) : 100}vw`}
					className={`h-auto w-full shadow-[0_1px_2px_rgba(0,0,0,0.12),0_3px_10px_rgba(0,0,0,0.1)] ${cropOnMobile ? "max-sm:aspect-[3/2] max-sm:object-cover" : ""}`}
				/>
			</div>
			{caption && <figcaption className="body px-2 pt-2 text-zinc-500 sm:px-0">{caption}</figcaption>}
		</figure>
	);
}
