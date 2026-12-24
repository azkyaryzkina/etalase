import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WARNA } from '@/constants/warna';

export default function KartuProduk({
  produk,
  favorit,
  onTekanFavorit,
  onTekan,
}) {
  const kategori = produk.category.split('-').join(' ').toUpperCase();

  return (
    <Pressable
      style={styles.kartu}
      onPress={onTekan}
      accessibilityRole="button"
      accessibilityLabel={`Lihat detail ${produk.title}`}
    >
      <View style={styles.wadahGambar}>
        <Image
          source={{ uri: produk.thumbnail }}
          style={styles.gambar}
          resizeMode="contain"
        />
        <Pressable
          style={styles.tombolFavorit}
          onPress={(e) => {
            e?.stopPropagation?.();
            onTekanFavorit?.();
          }}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={
            favorit ? 'Hapus dari favorit' : 'Tambahkan ke favorit'
          }
        >
          <Ionicons
            name={favorit ? 'heart' : 'heart-outline'}
            size={18}
            color={favorit ? WARNA.favorit : WARNA.teksRedup}
          />
        </Pressable>
      </View>

      <View style={styles.konten}>
        <Text style={styles.kategori}>{kategori}</Text>
        <Text style={styles.nama} numberOfLines={2}>
          {produk.title}
        </Text>

        <View style={styles.barisBawah}>
          <Text style={styles.harga}>${produk.price}</Text>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color={WARNA.bintang} />
            <Text style={styles.teksRating}>{produk.rating.toFixed(1)}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kartu: {
    width: '48%',
    backgroundColor: WARNA.kartu,
    borderRadius: 12,
    padding: 10,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  wadahGambar: {
    position: 'relative',
    height: 130,
    backgroundColor: WARNA.latarGambar,
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tombolFavorit: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: WARNA.kartu,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  gambar: {
    width: '100%',
    height: '100%',
  },
  konten: {
    paddingTop: 10,
    flex: 1,
    justifyContent: 'space-between',
  },
  kategori: {
    alignSelf: 'flex-start',
    fontSize: 10,
    fontWeight: '600',
    color: WARNA.utama,
    backgroundColor: WARNA.utamaMuda,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 6,
  },
  nama: {
    fontSize: 14,
    fontWeight: '600',
    color: WARNA.teks,
    lineHeight: 19,
    marginBottom: 8,
  },
  barisBawah: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  harga: {
    fontSize: 15,
    fontWeight: 'bold',
    color: WARNA.utama,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  teksRating: {
    fontSize: 12,
    fontWeight: '600',
    color: WARNA.teksRedup,
  },
});
