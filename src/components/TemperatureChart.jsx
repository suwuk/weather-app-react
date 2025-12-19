import { memo } from "react";
import {
	Area,
	AreaChart,
	LabelList,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";

// Komponen Label dipisah agar kode utama tidak menumpuk
const CustomLabel = ({ x, y, value, index, maxTemp }) => {
	// Tampilkan label hanya tiap 3 jam (index 0, 3, 6, ...)
	if (index % 3 !== 0) return null;

	const isMax = value === maxTemp;
	return (
		<text
			x={x}
			y={y - 12}
			fill={isMax ? "#ef4444" : "#cbd5e1"}
			fontSize={isMax ? 14 : 11}
			fontWeight={isMax ? "bold" : "500"}
			textAnchor="middle"
		>
			{Math.round(value)}°
		</text>
	);
};

const TemperatureChart = ({ data, maxTemp }) => {
	if (!data?.length) return null;

	return (
		<div className="w-full bg-[#222] mb-20 p-4 rounded-3xl border border-white/5">
			<h3 className="text-gray-400 text-sm font-medium mb-4 ml-4">
				Suhu 24 Jam Terakhir
			</h3>

			<div className="h-55 w-full">
				<ResponsiveContainer width="100%" height="100%">
					<AreaChart
						data={data}
						margin={{ top: 30, right: 10, left: 10, bottom: 0 }}
					>
						<defs>
							<linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
								<stop offset="5%" stopColor="#facc15" stopOpacity={0.3} />
								<stop offset="95%" stopColor="#facc15" stopOpacity={0} />
							</linearGradient>
						</defs>

						<XAxis
							dataKey="time"
							stroke="#64748b"
							fontSize={11}
							tickLine={false}
							axisLine={false}
							interval={2} // Tampil tiap 3 jam
							tick={{ dy: 10 }}
						/>

						<YAxis
							hide
							domain={[
								(dataMin) => Math.floor(dataMin - 2),
								(dataMax) => Math.ceil(dataMax + 3),
							]}
						/>

						<Tooltip
							cursor={{
								stroke: "#facc15",
								strokeWidth: 1,
								strokeDasharray: "4 4",
							}}
							contentStyle={{
								backgroundColor: "#1e293b",
								border: "none",
								borderRadius: "12px",
								fontSize: "12px",
							}}
							itemStyle={{ color: "#facc15" }}
						/>

						<Area
							type="monotone"
							dataKey="temp"
							stroke="#facc15"
							fill="url(#tempGradient)"
							strokeWidth={3}
							dot={false}
							animationDuration={1500}
						>
							<LabelList
								dataKey="temp"
								content={<CustomLabel maxTemp={maxTemp} />}
							/>
						</Area>
					</AreaChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
};

// Gunakan memo agar chart tidak re-render kecuali datanya berubah
export default memo(TemperatureChart);
