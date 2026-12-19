import { StyleSheet, Text, View } from 'react-native';
import { WARNA } from '@/constants/warna';

export default function BannerPromo({ judul, keterangan }) {
  return (
    <View style={styles.banner}>
      <Text style={styles.judul}>{judul}</Text>
      <Text style={styles.keterangan}>{keterangan}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: WARNA.utama,
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },
  judul: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  keterangan: {
    color: '#FFFFFF',
    fontSize: 13,
    opacity: 0.92,
  },
});
