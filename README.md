# Etalase

Aplikasi katalog produk berbasis **React Native** dan **Expo** yang dikembangkan untuk **Praktikum Pemrograman Android**.

- **Versi Aplikasi**: `1.0.0`
- **Tema**: Rose (`#DB2777` & `#FCE7F3`)
- **Paket Android**: `com.praktikum.etalase`

---

## Fitur Utama

- **Katalog Produk Dua Kolom**: Menampilkan daftar produk menggunakan `FlatList` dengan tata letak grid dua kolom.
- **Banner Promosi**: Menampilkan informasi promo pada bagian atas daftar produk.
- **Pencarian Produk**: Pencarian berdasarkan nama produk tanpa membedakan huruf besar/kecil, dilengkapi tombol hapus kata kunci.
- **Filter Kategori**: Pilihan kategori produk yang dihasilkan secara dinamis dari data API menggunakan `ScrollView` horizontal.
- **Pengurutan Harga Termurah**: Tombol untuk mengurutkan produk dari harga terendah ke tertinggi serta kembali ke urutan awal tanpa mengubah data sumber.
- **Favorit Produk**: Menandai dan menghapus produk favorit melalui ikon hati pada setiap kartu produk.
- **Filter Semua dan Favorit**: Tombol kapsul untuk beralih antara tampilan seluruh produk dan daftar produk favorit beserta jumlahnya.
- **Penyimpanan Favorit Permanen**: Menyimpan daftar ID favorit secara lokal menggunakan `AsyncStorage` (`daftar-favorit`).
- **Penyimpanan Kata Kunci Pencarian Terakhir**: Memulihkan dan menyimpan kata kunci pencarian terakhir secara lokal menggunakan `AsyncStorage` (`kata-kunci-terakhir`).
- **Detail Produk dan Galeri Gambar**: Halaman detail produk dinamis dengan galeri gambar geser horizontal (`ScrollView` + `pagingEnabled`), indikator posisi, deskripsi, harga, diskon, stok, rating, merek, garansi, pengiriman, dan kebijakan pengembalian.
- **Integrasi API DummyJSON**: Mengambil daftar dan detail produk secara langsung dari `https://dummyjson.com`.
- **Status Loading, Error, dan Retry**: Penanganan status memuat (`ActivityIndicator`), tampilan error (`LayarError`), serta tombol **Coba Lagi**.
- **Pull to Refresh**: Menyegarkan daftar produk dengan menarik layar ke bawah sambil mempertahankan data lama jika penyegaran gagal.
- **Tema Rose**: Menggunakan palet warna Rose (`#DB2777` sebagai warna utama dan `#FCE7F3` sebagai warna pendukung).
- **Ikon dan Splash Screen Aplikasi**: Konfigurasi ikon aplikasi, adaptive icon Android, serta `expo-splash-screen` bertema Rose.

---

## Teknologi yang Digunakan

Mengacu pada [package.json](package.json):

| Teknologi / Paket | Versi |
| --- | --- |
| Expo SDK | `~58.1.5` |
| Expo Router | `~58.1.2` |
| React | `19.3.0` |
| React Native | `0.88.2` |
| `@react-native-async-storage/async-storage` | `2.2.0` |
| `expo-splash-screen` | `~58.0.16` |
| `@expo/vector-icons` | `^15.0.2` |
| `expo-constants` | `~58.0.16` |
| `expo-font` | `~58.0.12` |
| `expo-linking` | `~58.0.18` |
| `expo-status-bar` | `~58.0.6` |
| `react-native-safe-area-context` | `~5.11.1` |
| `react-native-screens` | `~4.31.0` |

---

## Cara Menjalankan Project

1. **Clone repository**:
   ```bash
   git clone https://github.com/azkyaryzkina/etalase.git
   cd etalase
   ```

2. **Pasang dependensi**:
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan Expo**:
   ```bash
   npx expo start
   ```
   Pindai QR code yang muncul menggunakan aplikasi **Expo Go** (iOS/Android) atau jalankan pada emulator.

---

## Cara Build APK (EAS Build)

Build APK Android menggunakan profil `preview` yang telah dikonfigurasi pada [eas.json](eas.json):

```bash
npx eas-cli@latest build --platform android --profile preview
```

---

## Rilis dan Pengujian Perangkat

- **Ketersediaan APK**: File APK v1.0.0 akan tersedia melalui menu [GitHub Releases](https://github.com/azkyaryzkina/etalase/releases) setelah rilis dipublikasikan.
- **Pengujian Perangkat**:
  - **iPhone**: Diuji melalui **Expo Go**.
  - **Redmi Pad 2**: Diuji langsung menggunakan file **APK** hasil EAS Build (`preview`).

---

## Identitas Pengembang

- **Nama**: Azkya Ryzkina
- **NIM**: 2310010393
- **Program Studi**: Teknik Informatika

---

## Lisensi

Project ini menggunakan lisensi **MIT** sebagaimana tercantum pada berkas [LICENSE](LICENSE).
