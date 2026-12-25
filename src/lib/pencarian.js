import AsyncStorage from '@react-native-async-storage/async-storage';

const KUNCI_PENCARIAN = 'kata-kunci-terakhir';

/**
 * Memuat kata kunci pencarian terakhir dari penyimpanan lokal.
 */
export async function muatKataKunci() {
  try {
    const nilai = await AsyncStorage.getItem(KUNCI_PENCARIAN);
    return typeof nilai === 'string' ? nilai : '';
  } catch (error) {
    console.warn('Gagal memuat kata kunci pencarian:', error);
    return '';
  }
}

/**
 * Menyimpan kata kunci pencarian terakhir sebagai string biasa.
 */
export async function simpanKataKunci(kataKunci) {
  try {
    const teks = typeof kataKunci === 'string' ? kataKunci : '';
    await AsyncStorage.setItem(KUNCI_PENCARIAN, teks);
  } catch (error) {
    console.warn('Gagal menyimpan kata kunci pencarian:', error);
  }
}
