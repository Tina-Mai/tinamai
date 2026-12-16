import PageFrame from "@/components/Global/PageFrame";

export default function EssaysLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return <PageFrame light className="system-cursor">{children}</PageFrame>;
}
