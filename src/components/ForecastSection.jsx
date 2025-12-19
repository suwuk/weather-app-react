import { useRef } from "react";
import getDay from "../utils/getDay";

const ForecastSection = ({ days }) => {
	const scrollRef = useRef(null);

	const scroll = (direction) => {
		const { current } = scrollRef;
		if (current) {
			const scrollAmount = window.innerWidth < 640 ? 200 : 400;
			current.scrollBy({
				left: direction === "left" ? -scrollAmount : scrollAmount,
				behavior: "smooth",
			});
		}
	};

	return (
		<div className="mt-12">
			<div className="flex justify-between items-center mb-6">
				<h2 className="text-2xl font-semibold">Perkiraan 7 Hari</h2>

				<div className="flex gap-2 sm:hidden">
					<ScrollButton onClick={() => scroll("left")} direction="left" />
					<ScrollButton onClick={() => scroll("right")} direction="right" />
				</div>
			</div>

			<div
				ref={scrollRef}
				className="flex gap-6 overflow-x-auto pb-10 snap-x scroll-smooth scrollbar-hide sm:flex-wrap sm:overflow-visible sm:justify-center lg:justify-between sm:gap-4"
			>
				{days.map((dayData) => (
					<div
						key={dayData.date}
						className="min-w-45 p-6 rounded-[2.5rem] bg-linear-to-b from-blue-600 to-blue-900 text-white shadow-2xl border border-blue-400/20 shrink-0 flex flex-col items-center snap-center sm:min-w-35 sm:w-[calc(14.28%-1rem)] sm:p-5 lg:min-w-40"
					>
						<h2 className="text-lg sm:text-sm lg:text-lg font-light tracking-wide text-blue-100 text-center">
							{getDay(dayData.date)}
						</h2>
						<img
							src={dayData.day.condition.icon}
							alt="icon"
							className="w-16 sm:w-12 lg:w-20 h-auto my-4 drop-shadow-2xl"
						/>
						<div className="flex justify-between items-center w-full px-1 mt-auto">
							<TempDisplay
								label="Min"
								val={Math.round(dayData.day.mintemp_c)}
							/>
							<div className="h-8 w-px bg-blue-400/30 mx-1"></div>
							<TempDisplay
								label="Max"
								val={Math.round(dayData.day.maxtemp_c)}
								align="right"
							/>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

// Helper components
const TempDisplay = ({ label, val, align = "left" }) => (
	<div className={`flex flex-col ${align === "right" ? "text-right" : ""}`}>
		<span className="text-[9px] uppercase text-blue-200/70 font-bold">
			{label}
		</span>
		<div className="text-sm lg:text-md font-semibold">{val}°</div>
	</div>
);

const ScrollButton = ({ onClick, direction }) => (
	<button
		type="button"
		onClick={onClick}
		aria-label={direction === "left" ? "Geser ke kiri" : "Geser ke kanan"}
		className={`p-2 rounded-full transition-all active:scale-90 shadow-lg flex items-center justify-center ${
			direction === "left" ? "bg-white text-blue-600" : "bg-blue-600 text-white"
		}`}
	>
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 640 640"
			className="w-5 h-5 fill-current"
			aria-labelledby="buttonNext"
		>
			<title id="buttonNext">Icon Geser</title>
			<path
				d={
					direction === "left"
						? "M73.4 297.4C60.9 309.9 60.9 330.2 73.4 342.7L233.4 502.7C245.9 515.2 266.2 515.2 278.7 502.7C291.2 490.2 291.2 469.9 278.7 457.4L173.3 352L544 352C561.7 352 576 337.7 576 320C576 302.3 561.7 288 544 288L173.3 288L278.7 182.6C291.2 170.1 291.2 149.8 278.7 137.3C266.2 124.8 245.9 124.8 233.4 137.3L73.4 297.3z"
						: "M566.6 342.6C579.1 330.1 579.1 309.8 566.6 297.3L406.6 137.3C394.1 124.8 373.8 124.8 361.3 137.3C348.8 149.8 348.8 170.1 361.3 182.6L466.7 288L96 288C78.3 288 64 302.3 64 320C64 337.7 78.3 352 96 352L466.7 352L361.3 457.4C348.8 469.9 348.8 490.2 361.3 502.7C373.8 515.2 394.1 515.2 406.6 502.7L566.6 342.7z"
				}
			/>
		</svg>
	</button>
);

export default ForecastSection;
