const textOf = (node) => (node.type === "text" ? node.value : (node.children ?? []).map(textOf).join(""));

const isBackref = (node) => node.properties?.dataFootnoteBackref !== undefined;

const clone = (nodes) => nodes.filter((node) => !isBackref(node)).map((node) => (node.children ? { ...node, children: clone(node.children) } : { ...node }));

const el = (tagName, className, children) => ({ type: "element", tagName, properties: { className: [className] }, children });

export default function rehypeSidenotes() {
	return (tree) => {
		const notes = new Map();
		const collect = (node) => {
			const id = String(node.properties?.id ?? "");
			if (node.tagName === "li" && id.startsWith("user-content-fn-")) notes.set(id, node);
			node.children?.forEach(collect);
		};
		collect(tree);

		const build = (ref, li) => {
			const paragraphs = li.children.filter((child) => child.type === "element");
			const body = paragraphs.flatMap((p, i) => (i === 0 ? clone(p.children) : [el("span", "sidenote-para", clone(p.children))]));
			const content = body.filter((node) => node.type === "element" || node.value.trim());
			const urlOnly = content.length === 1 && content[0].tagName === "a";
			return el("span", urlOnly ? "sidenote sidenote-url" : "sidenote", [el("span", "sidenote-num", [{ type: "text", value: textOf(ref) }]), { type: "text", value: " " }, ...body]);
		};

		const walk = (node) => {
			if (!node.children) return;
			node.children = node.children.flatMap((child) => {
				const ref = child.tagName === "sup" && child.children?.find((c) => c.properties?.dataFootnoteRef !== undefined);
				const li = ref && notes.get(String(ref.properties.href).slice(1));
				if (!li) {
					walk(child);
					return [child];
				}
				return [child, build(ref, li)];
			});
		};
		walk(tree);
	};
}
