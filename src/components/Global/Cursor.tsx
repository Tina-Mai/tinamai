"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import cursor from "@/assets/cursor.svg";

let last: { x: number; y: number } | null = null;

export default function Cursor({ color = "white" }: { color?: "white" | "black" }) {
	const ref = useRef<HTMLImageElement>(null);

	useEffect(() => {
		const img = ref.current;
		if (!img) return;
		const root = document.documentElement;

		const place = (x: number, y: number) => {
			img.style.transform = `translate3d(${x}px, ${y}px, 0)`;
			img.style.visibility = "visible";
			root.classList.add("custom-cursor");
			last = { x, y };
		};
		const hide = () => {
			img.style.visibility = "hidden";
			root.classList.remove("custom-cursor");
			last = null;
		};

		const onMove = (e: PointerEvent) => (e.pointerType === "mouse" ? place(e.clientX, e.clientY) : hide());
		const onOut = (e: PointerEvent) => !e.relatedTarget && hide(); // no relatedTarget: the pointer left the window

		if (last) place(last.x, last.y);
		document.addEventListener("pointermove", onMove);
		document.addEventListener("pointerdown", onMove);
		document.addEventListener("pointerout", onOut);
		return () => {
			document.removeEventListener("pointermove", onMove);
			document.removeEventListener("pointerdown", onMove);
			document.removeEventListener("pointerout", onOut);
			img.style.visibility = "hidden";
			root.classList.remove("custom-cursor"); // keep `last` so the next page's cursor picks up from here
		};
	}, []);

	return (
		<Image
			ref={ref}
			src={cursor}
			alt=""
			aria-hidden
			width={32}
			height={32}
			loading="eager" // a lazy image would still be loading the first time the cursor appears
			className={`pointer-events-none fixed left-0 top-0 z-[9999] invisible will-change-transform ${color === "black" ? "invert" : ""}`}
		/>
	);
}
