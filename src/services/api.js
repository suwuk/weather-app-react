import axios from "axios";

const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = import.meta.env.VITE_BASE_URL;

// instance axios
const weatherApi = axios.create({
	baseURL: BASE_URL,
	params: {
		key: API_KEY,
	},
});

const getForecastWeather = async (location, day = 7) => {
	try {
		const response = await weatherApi.get("/forecast.json", {
			params: {
				q: location,
				days: day,
			},
		});

		return response.data;
	} catch (error) {
		const errorMessage =
			error.response?.data?.error?.message || "Gagal mengambil data cuaca.";

		console.error(`[Weather Service Error]: ${errorMessage}`);

		throw new Error(errorMessage);
	}
};

export default getForecastWeather;
