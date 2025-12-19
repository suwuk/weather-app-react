# 🌤️ WeatherVerse - Modern Weather Dashboard

WeatherVerse adalah aplikasi pemantauan cuaca real-time yang dibangun dengan **React**, **Vite**, dan **Tailwind CSS**. Aplikasi ini memungkinkan pengguna mencari lokasi di seluruh dunia untuk mendapatkan detail cuaca saat ini, grafik suhu 24 jam, hingga perkiraan cuaca 7 hari ke depan.



## 🚀 Fitur Utama

* **Pencarian Lokasi Global**: Cari cuaca di kota mana pun di seluruh dunia.
* **Peta Interaktif**: Integrasi dengan `Leaflet` untuk visualisasi lokasi yang akurat.
* **Grafik Suhu**: Visualisasi data suhu per jam menggunakan `Recharts`.
* **Detail Cuaca Lengkap**: Informasi Kelembapan, Kecepatan Angin, dan Indeks UV.
* **Desain Responsif**: Pengalaman pengguna yang mulus di perangkat mobile, tablet, maupun desktop.
* **Performa Cepat**: Dibangun di atas Vite untuk pengalaman pengembangan dan runtime yang sangat cepat.

## 🛠️ Stack Teknologi

* **Frontend**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
* **Styling**: [Tailwind CSS](https://tailwindcss.com/)
* **Data Fetching**: [Axios](https://axios-http.com/)
* **Maps**: [React Leaflet](https://react-leaflet.js.org/)
* **Charts**: [Recharts](https://recharts.org/)
* **Linter & Formatter**: [Biome](https://biomejs.dev/) (Tooling modern yang super cepat)

## 📁 Struktur Folder (Best Practice)

Proyek ini mengikuti prinsip *Separation of Concerns* untuk skalabilitas yang lebih baik:

```text
src/
├── components/   # UI Reusable (SearchBar, Map, Chart, dll)
├── hooks/        # Custom logic (useWeather untuk API)
├── services/     # Konfigurasi API (Axios instance)
├── utils/        # Fungsi helper (Format tanggal, Leaflet fix)
└── assets/       # File statis (Gambar/Ikon)
```

## 📦 Instalasi & Cara Pemakaian

Ikuti langkah berikut untuk menjalankan proyek di mesin lokal Anda:

### 1. Clone & Install
```sh
git clone [https://github.com/suwuk/weather-app-react.git](https://github.com/suwuk/weather-app-react.git)
cd weather-app
npm install
```

### 2. Fill The API Key
Saya menggunakan API dari [https://www.weatherapi.com/docs/](https://www.weatherapi.com/docs/). Register dan get API Key nya
isi VITE_API_KEY=your_api_key dengan api key kalian di .env file

### 3. Run Application
```sh
npm run dev
```