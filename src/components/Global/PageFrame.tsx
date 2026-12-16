export default function PageFrame({ light = false, className = "", children }: { light?: boolean; className?: string; children: React.ReactNode }) {
	return <div className={`min-h-screen p-8 pr-14 sm:pr-8 ${light ? "light-page" : ""} ${className}`}>{children}</div>;
}
