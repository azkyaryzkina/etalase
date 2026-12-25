import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

/**
 * Tombol filter berbentuk kapsul dengan ikon dan status aktif.
 */
export default function TombolFilter({ label, ikon, aktif, onTekan }) {
  return (
    <Pressable
      onPress={onTekan}
      style={[styles.tombol, aktif && styles.tombolAktif]}
      accessibilityRole="button"
      accessibilityState={{ selected: Boolean(aktif) }}
    >
      <Ionicons
        name={ikon}
        size={15}
        color={aktif ? '#FFFFFF' : WARNA.teksRedup}
      />
      <Text style={[styles.teks, aktif && styles.teksAktif]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tombol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: WARNA.kartu,
    borderWidth: 1,
    borderColor: WARNA.garis,
  },
  tombolAktif: {
    backgroundColor: WARNA.utama,
    borderColor: WARNA.utama,
  },
  teks: {
    fontSize: 13,
    fontWeight: '600',
    color: WARNA.teksRedup,
  },
  teksAktif: {
    color: '#FFFFFF',
  },
});
