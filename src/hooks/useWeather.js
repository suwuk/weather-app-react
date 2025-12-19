import { useState } from "react";
import getForecastWeather from "../services/api";

export const useWeather = () => {
	const [forecast, setForecast] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	const fetchWeather = async (location, day = 7) => {
		setLoading(true);
		setError("");
		try {
			const data = await getForecastWeather(location, day);
			setForecast(data);
		} catch (err) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	return { forecast, loading, error, fetchWeather };
};
