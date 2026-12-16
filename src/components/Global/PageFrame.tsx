export default function PageFrame({ light = false, children }: { light?: boolean; children: React.ReactNode }) {
	return <div className={`min-h-screen p-8 pr-14 sm:pr-8 ${light ? "light-page" : ""}`}>{children}</div>;
}
