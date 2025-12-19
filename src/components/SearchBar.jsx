const SearchBar = ({ location, setLocation, onSubmit, loading, isCompact }) => {
	return (
		<form
			onSubmit={onSubmit}
			className={`transition-all duration-500 ease-in-out ${
				!isCompact
					? "flex flex-col space-y-4 items-center w-full"
					: "w-full pb-6 mb-8 flex items-center justify-center"
			}`}
		>
			<div
				className={`relative w-full transition-all duration-500 ${
					!isCompact ? "max-w-md" : "max-w-2xl"
				}`}
			>
				<input
					className="w-full py-4 pl-6 pr-16 bg-white text-gray-700 placeholder-gray-400 rounded-full border shadow-sm focus:ring-2 focus:ring-blue-400 outline-none"
					type="text"
					placeholder="Cari lokasi (contoh: Jakarta)..."
					value={location}
					onChange={(e) => setLocation(e.target.value)}
					required
				/>
				<button
					type="submit"
					disabled={loading}
					aria-label="Cari lokasi"
					className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-all active:scale-90 disabled:bg-gray-400"
				>
					{loading ? (
						<div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
					) : (
						<svg
							xmlns="http://www.w3.org/2000/svg"
							className="h-5 w-5"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
							aria-labelledby="searchIconTitle"
						>
							<title id="searchIconTitle">Ikon Pencarian Lokasi</title>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2.5}
								d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
							/>
						</svg>
					)}
				</button>
			</div>
		</form>
	);
};

export default SearchBar;
