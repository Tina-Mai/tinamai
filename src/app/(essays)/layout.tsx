import PageFrame from "@/components/Global/PageFrame";

export default function EssaysLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return <PageFrame light>{children}</PageFrame>;
}
