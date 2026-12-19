import { ScrollView, StyleSheet, Text, View } from 'react-native';
import BannerPromo from '@/components/BannerPromo';
import KartuProduk from '@/components/KartuProduk';
import { WARNA } from '@/constants/warna';
import { DAFTAR_PRODUK } from '@/data/produk';

export default function Beranda() {
  return (
    <ScrollView
      style={styles.layar}
      contentContainerStyle={styles.konten}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
        <Text style={styles.judul}>Temukan produk favoritmu</Text>
      </View>

      <BannerPromo
        judul="Diskon Akhir Pekan"
        keterangan="Hemat hingga 30% untuk produk pilihan"
      />

      <View style={styles.grid}>
        {DAFTAR_PRODUK.map((produk) => (
          <KartuProduk key={produk.id} produk={produk} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: WARNA.latar,
  },
  konten: {
    padding: 16,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
    marginBottom: 4,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    color: WARNA.teks,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
