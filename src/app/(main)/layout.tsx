import Cursor from "@/components/Global/Cursor";

export default function MainLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<div className="min-h-screen p-8 pr-14 sm:pr-8">
			<Cursor />
			{children}
		</div>
	);
}
