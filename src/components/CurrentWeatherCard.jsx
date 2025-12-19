const CurrentWeatherCard = ({ data }) => {
	const { current } = data;

	return (
		<div className="relative overflow-hidden w-full bg-linear-to-br from-blue-500 to-blue-700 p-8 rounded-[2.5rem] shadow-lg flex flex-col justify-center">
			<div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
				<div className="text-center sm:text-left">
					<img
						src={current.condition.icon}
						alt="icon"
						className="w-24 h-24 mx-auto sm:mx-0 drop-shadow-lg"
					/>
					<h3 className="text-6xl sm:text-7xl font-black mt-2">
						{Math.round(current.temp_c)}
						<span className="text-3xl font-light text-blue-200">°C</span>
					</h3>
					<p className="text-xl font-medium text-blue-100 capitalize">
						{current.condition.text}
					</p>
				</div>

				<div className="w-full sm:w-auto flex flex-col gap-4 bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20">
					<WeatherDetail label="💧 Humidity" value={`${current.humidity}%`} />
					<div className="h-px bg-white/10"></div>
					<WeatherDetail label="💨 Wind" value={`${current.wind_kph} km/h`} />
					<div className="h-px bg-white/10"></div>
					<WeatherDetail label="☀️ UV Index" value={current.uv} />
				</div>
			</div>
		</div>
	);
};

// Sub-komponen kecil untuk baris detail (internal use)
const WeatherDetail = ({ label, value }) => (
	<div className="flex justify-between gap-8 text-sm sm:text-base">
		<span>{label}</span>
		<span className="font-bold">{value}</span>
	</div>
);

export default CurrentWeatherCard;
