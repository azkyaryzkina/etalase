import AsyncStorage from '@react-native-async-storage/async-storage';

const KUNCI_FAVORIT = 'daftar-favorit';

/**
 * Memuat daftar ID produk favorit yang tersimpan di penyimpanan lokal.
 */
export async function muatFavorit() {
  try {
    const dataTersimpan = await AsyncStorage.getItem(KUNCI_FAVORIT);
    if (!dataTersimpan) {
      return [];
    }
    const hasil = JSON.parse(dataTersimpan);
    return Array.isArray(hasil) ? hasil : [];
  } catch (error) {
    console.warn('Gagal memuat favorit dari penyimpanan lokal:', error);
    return [];
  }
}

/**
 * Menyimpan daftar ID produk favorit ke penyimpanan lokal.
 */
export async function simpanFavorit(daftarId) {
  try {
    const dataJson = JSON.stringify(Array.isArray(daftarId) ? daftarId : []);
    await AsyncStorage.setItem(KUNCI_FAVORIT, dataJson);
  } catch (error) {
    console.warn('Gagal menyimpan favorit ke penyimpanan lokal:', error);
  }
}
