export default function rehypeGlueBackref() {
	const walk = (node) => {
		node.children?.forEach((child, i) => {
			const prev = node.children[i - 1];
			if (child.properties?.dataFootnoteBackref !== undefined && prev?.type === "text") {
				prev.value = prev.value.replace(/\s+$/, " ");
			}
			walk(child);
		});
	};
	return walk;
}
