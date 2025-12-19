import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { fixLeafletIcon } from "../utils/leafletConfig";

fixLeafletIcon();

const RecenterAutomatically = ({ lat, lon }) => {
	const map = useMap();
	useEffect(() => {
		map.setView([lat, lon], map.getZoom());
	}, [lat, lon, map]);
	return null;
};

const MapLocation = ({ lat, lon, locationName }) => {
	return (
		<div className="w-full h-full group flex flex-col">
			<div className="grow min-h-87.5 lg:h-full w-full rounded-3xl overflow-hidden border-4 border-white shadow-lg shadow-blue-500/40 ring-1 ring-gray-200">
				<MapContainer
					center={[lat, lon]}
					zoom={13}
					scrollWheelZoom={false}
					style={{ height: "100%", width: "100%" }}
				>
					<TileLayer
						attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
						url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
					/>

					<RecenterAutomatically lat={lat} lon={lon} />

					<Marker position={[lat, lon]}>
						<Popup>
							{locationName} <br /> {lat}, {lon}
						</Popup>
					</Marker>
				</MapContainer>
			</div>
		</div>
	);
};

export default MapLocation;
