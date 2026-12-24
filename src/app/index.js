import { useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BannerPromo from '@/components/BannerPromo';
import KartuProduk from '@/components/KartuProduk';
import { WARNA } from '@/constants/warna';
import { DAFTAR_PRODUK } from '@/data/produk';

export default function Beranda() {
  const [favorit, setFavorit] = useState([]);
  const [kataKunci, setKataKunci] = useState('');

  const ubahFavorit = (idProduk) => {
    setFavorit((prev) =>
      prev.includes(idProduk)
        ? prev.filter((id) => id !== idProduk)
        : [...prev, idProduk]
    );
  };

  const kataKunciBersih = kataKunci.trim().toLowerCase();
  const produkTersaring = DAFTAR_PRODUK.filter((produk) =>
    produk.title.toLowerCase().includes(kataKunciBersih)
  );

  const renderProduk = ({ item }) => (
    <KartuProduk
      produk={item}
      favorit={favorit.includes(item.id)}
      onTekanFavorit={() => ubahFavorit(item.id)}
    />
  );

  const renderKosong = () => (
    <View style={styles.wadahKosong}>
      <Ionicons name="search-outline" size={44} color={WARNA.teksRedup} />
      <Text style={styles.judulKosong}>Produk tidak ditemukan</Text>
      <Text style={styles.keteranganKosong}>
        Coba kata kunci lain, misalnya &quot;watch&quot; atau &quot;apple&quot;.
      </Text>
    </View>
  );

  return (
    <View style={styles.layar}>
      <View style={styles.bagianAtas}>
        <View style={styles.header}>
          <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
          <Text style={styles.judul}>Temukan produk favoritmu</Text>
        </View>

        <View style={styles.wadahCari}>
          <Ionicons name="search" size={18} color={WARNA.teksRedup} />
          <TextInput
            style={styles.inputCari}
            value={kataKunci}
            onChangeText={setKataKunci}
            placeholder="Cari produk..."
            placeholderTextColor={WARNA.teksRedup}
            returnKeyType="search"
          />
          {kataKunci.length > 0 && (
            <Pressable
              onPress={() => setKataKunci('')}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Hapus kata kunci"
            >
              <Ionicons
                name="close-circle"
                size={18}
                color={WARNA.teksRedup}
              />
            </Pressable>
          )}
        </View>

        <Text style={styles.jumlahHasil}>
          {produkTersaring.length} produk ditemukan
        </Text>
      </View>

      <FlatList
        data={produkTersaring}
        renderItem={renderProduk}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.barisGrid}
        contentContainerStyle={styles.kontenDaftar}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          kataKunciBersih === '' ? (
            <BannerPromo
              judul="Diskon Akhir Pekan"
              keterangan="Hemat hingga 30% untuk produk pilihan"
            />
          ) : null
        }
        ListEmptyComponent={renderKosong}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: WARNA.latar,
  },
  bagianAtas: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
    backgroundColor: WARNA.latar,
  },
  header: {
    marginBottom: 14,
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
  wadahCari: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: WARNA.kartu,
    borderWidth: 1,
    borderColor: WARNA.garis,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
    marginBottom: 10,
  },
  inputCari: {
    flex: 1,
    fontSize: 14,
    color: WARNA.teks,
    paddingVertical: 0,
  },
  jumlahHasil: {
    fontSize: 13,
    color: WARNA.teksRedup,
    fontWeight: '500',
  },
  kontenDaftar: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 24,
    flexGrow: 1,
  },
  barisGrid: {
    justifyContent: 'space-between',
  },
  wadahKosong: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  judulKosong: {
    fontSize: 16,
    fontWeight: 'bold',
    color: WARNA.teks,
    marginTop: 12,
    marginBottom: 6,
  },
  keteranganKosong: {
    fontSize: 13,
    color: WARNA.teksRedup,
    textAlign: 'center',
    lineHeight: 19,
  },
});
