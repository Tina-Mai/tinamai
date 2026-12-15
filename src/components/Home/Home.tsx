import Intro from "./Intro";
import HomeSection from "./HomeSection";
import CurrentList from "./Current/CurrentList";
import PastList from "./Past/PastList";
import OtherList from "./Other/OtherList";

export default function Home() {
	return (
		<main className="flex flex-col items-center">
			<div className="z-10 w-full max-w-7xl items-start justify-between sm:flex">
				<div className="sm:w-1/5 max-w-xs pb-14 sm:pb-20">
					<Intro />
				</div>
				<div className="grid text-left sm:mb-0 sm:w-3/5 xs:grid-cols-3 gap-x-10 gap-y-20">
					<HomeSection title="CURRENTLY" settings={{ speed: 0.4, tick: 10 }} items={CurrentList} />
					<HomeSection title="PREVIOUSLY" settings={{ speed: 0.5, tick: 8 }} items={PastList} />
					<HomeSection title="ADDITIONALLY" settings={{ speed: 0.4, tick: 10 }} items={OtherList} />
				</div>
			</div>
		</main>
	);
}
