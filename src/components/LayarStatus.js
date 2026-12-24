import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

/**
 * Tampilan status saat data sedang diambil dari API.
 */
export function LayarMemuat({ pesan = 'Memuat data...' }) {
  return (
    <View style={styles.wadah}>
      <ActivityIndicator size="large" color={WARNA.utama} />
      <Text style={styles.teksMemuat}>{pesan}</Text>
    </View>
  );
}

/**
 * Tampilan status saat pengambilan data gagal, lengkap dengan tombol Coba Lagi.
 */
export function LayarError({
  pesan = 'Terjadi kesalahan saat menghubungi server.',
  onCobaLagi,
}) {
  return (
    <View style={styles.wadah}>
      <Ionicons name="cloud-offline-outline" size={48} color={WARNA.teksRedup} />
      <Text style={styles.judulError}>Gagal memuat data</Text>
      <Text style={styles.pesanError}>{pesan}</Text>
      {onCobaLagi ? (
        <Pressable
          style={styles.tombolCobaLagi}
          onPress={onCobaLagi}
          accessibilityRole="button"
          accessibilityLabel="Coba lagi memuat data"
        >
          <Text style={styles.teksTombol}>Coba Lagi</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wadah: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: WARNA.latar,
  },
  teksMemuat: {
    marginTop: 12,
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judulError: {
    marginTop: 12,
    fontSize: 17,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  pesanError: {
    marginTop: 6,
    fontSize: 13,
    color: WARNA.teksRedup,
    textAlign: 'center',
    lineHeight: 19,
    marginBottom: 18,
  },
  tombolCobaLagi: {
    backgroundColor: WARNA.utama,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 10,
  },
  teksTombol: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});
