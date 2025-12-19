import { useMemo, useState } from "react";
import CurrentWeatherCard from "./components/CurrentWeatherCard";
import ForecastSection from "./components/ForecastSection";
import MapLocation from "./components/MapLocation";
import SearchBar from "./components/SearchBar";
import TemperatureChart from "./components/TemperatureChart";
import { useWeather } from "./hooks/useWeather";

function App() {
	const [location, setLocation] = useState("");
	const { forecast, loading, error, fetchWeather } = useWeather();

	// Gunakan useMemo agar data chart tidak dihitung ulang jika tidak perlu
	const temperatureData = useMemo(() => {
		return (
			forecast?.forecast?.forecastday?.[0]?.hour?.map((item) => ({
				time: item.time.slice(11, 16),
				temp: item.temp_c,
			})) || []
		);
	}, [forecast]);

	const maxTemp = useMemo(
		() => Math.max(...temperatureData.map((d) => d.temp), 0),
		[temperatureData],
	);

	const handleSearch = (e) => {
		e.preventDefault();
		if (location.trim()) fetchWeather(location);
	};

	return (
		<div className="text-white bg-[#222] min-h-screen p-5 overflow-x-hidden">
			<div
				className={
					!forecast
						? "flex flex-col items-center justify-center min-h-screen"
						: ""
				}
			>
				{!forecast && (
					<div className="text-center animate-in fade-in zoom-in duration-500">
						<img
							src="/icon-weather.png"
							alt="weather"
							className="w-32 mb-4 mx-auto"
						/>
						<h1 className="text-4xl font-bold mb-8">Ayo cek cuaca Hari ini</h1>
					</div>
				)}

				<SearchBar
					location={location}
					setLocation={setLocation}
					onSubmit={handleSearch}
					loading={loading}
					isCompact={!!forecast}
				/>
			</div>

			{error && <p className="text-red-500 text-center mt-4">{error}</p>}

			{forecast && (
				<div className="w-full max-w-7xl mx-auto p-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
					<header className="mb-6 flex items-center gap-3">
						<div className="h-8 w-1.5 bg-blue-600 rounded-full"></div>
						<h2 className="text-2xl sm:text-3xl font-bold">
							{forecast.location.name},{" "}
							<span className="text-blue-600 font-light">
								{forecast.location.country}
							</span>
						</h2>
					</header>

					<div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
						<CurrentWeatherCard data={forecast} />
						<div className="w-full h-87.5 md:h-auto">
							<MapLocation
								lat={forecast.location.lat}
								lon={forecast.location.lon}
								locationName={forecast.location.name}
							/>
						</div>
					</div>

					{temperatureData.length > 0 && (
						<TemperatureChart data={temperatureData} maxTemp={maxTemp} />
					)}

					<ForecastSection days={forecast.forecast.forecastday} />
				</div>
			)}
		</div>
	);
}

export default App;
