export default function getDay(dateString) {
	const targetDate = new Date(dateString);
	const today = new Date();

	// Reset waktu ke 00:00 untuk perbandingan tanggal murni
	today.setHours(0, 0, 0, 0);
	targetDate.setHours(0, 0, 0, 0);

	const diffTime = targetDate - today;
	const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

	if (diffDays === 0) return "Today";
	if (diffDays === 1) return "Tommorow";

	// Jika lewat dari besok, tampilkan format tanggal biasa (Contoh: 19 Des)
	return targetDate.toLocaleDateString("id-ID", {
		day: "numeric",
		month: "short",
	});
}
