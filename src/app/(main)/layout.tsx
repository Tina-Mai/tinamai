import PageFrame from "@/components/Global/PageFrame";

export default function MainLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return <PageFrame>{children}</PageFrame>;
}
