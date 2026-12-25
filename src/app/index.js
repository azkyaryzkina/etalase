import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import BannerPromo from '@/components/BannerPromo';
import KartuProduk from '@/components/KartuProduk';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import TombolFilter from '@/components/TombolFilter';
import { WARNA } from '@/constants/warna';
import { ambilDaftarProduk } from '@/lib/api';
import { muatFavorit, simpanFavorit } from '@/lib/favorit';
import { muatKataKunci, simpanKataKunci } from '@/lib/pencarian';

const formatLabelKategori = (kategori) => {
  if (kategori === 'semua') {
    return 'Semua';
  }
  return kategori
    .split('-')
    .map((kata) => kata.charAt(0).toUpperCase() + kata.slice(1))
    .join(' ');
};

export default function Beranda() {
  const router = useRouter();
  const [daftarProduk, setDaftarProduk] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [menyegarkan, setMenyegarkan] = useState(false);
  const [pesanError, setPesanError] = useState('');
  const [favorit, setFavorit] = useState([]);
  const [favoritDimuat, setFavoritDimuat] = useState(false);
  const [kataKunci, setKataKunci] = useState('');
  const [kataKunciDimuat, setKataKunciDimuat] = useState(false);
  const [kategoriDipilih, setKategoriDipilih] = useState('semua');
  const [hanyaFavorit, setHanyaFavorit] = useState(false);
  const [urutTermurah, setUrutTermurah] = useState(false);

  const muatProduk = useCallback(async () => {
    setMemuat(true);
    setPesanError('');
    try {
      const hasil = await ambilDaftarProduk();
      setDaftarProduk(hasil);
    } catch (error) {
      setPesanError(error?.message || 'Gagal memuat daftar produk.');
    } finally {
      setMemuat(false);
    }
  }, []);

  const segarkan = useCallback(async () => {
    setMenyegarkan(true);
    try {
      const hasil = await ambilDaftarProduk();
      setDaftarProduk(hasil);
    } catch (error) {
      Alert.alert(
        'Gagal menyegarkan',
        error?.message ||
          'Tidak dapat memuat ulang data. Menampilkan data sebelumnya.'
      );
    } finally {
      setMenyegarkan(false);
    }
  }, []);

  useEffect(() => {
    muatProduk();
  }, [muatProduk]);

  useEffect(() => {
    let aktif = true;
    muatFavorit().then((hasil) => {
      if (aktif) {
        setFavorit(hasil);
        setFavoritDimuat(true);
      }
    });
    return () => {
      aktif = false;
    };
  }, []);

  useEffect(() => {
    if (!favoritDimuat) {
      return;
    }
    simpanFavorit(favorit);
  }, [favorit, favoritDimuat]);

  useEffect(() => {
    let aktif = true;
    muatKataKunci().then((hasil) => {
      if (aktif) {
        setKataKunci(hasil);
        setKataKunciDimuat(true);
      }
    });
    return () => {
      aktif = false;
    };
  }, []);

  useEffect(() => {
    if (!kataKunciDimuat) {
      return;
    }
    simpanKataKunci(kataKunci);
  }, [kataKunci, kataKunciDimuat]);

  if (memuat) {
    return <LayarMemuat pesan="Memuat daftar produk..." />;
  }

  if (pesanError) {
    return <LayarError pesan={pesanError} onCobaLagi={muatProduk} />;
  }

  const ubahFavorit = (idProduk) => {
    setFavorit((prev) =>
      prev.includes(idProduk)
        ? prev.filter((id) => id !== idProduk)
        : [...prev, idProduk]
    );
  };

  const daftarKategori = [
    'semua',
    ...new Set(daftarProduk.map((produk) => produk.category)),
  ];

  const kataKunciBersih = kataKunci.trim().toLowerCase();
  const produkTersaring = daftarProduk.filter((produk) => {
    const cocokFavorit = !hanyaFavorit || favorit.includes(produk.id);
    const cocokKategori =
      kategoriDipilih === 'semua' || produk.category === kategoriDipilih;
    const cocokKataKunci = produk.title
      .toLowerCase()
      .includes(kataKunciBersih);
    return cocokFavorit && cocokKategori && cocokKataKunci;
  });

  // Salin array sebelum sorting agar urutan asli daftarProduk tidak bermutasi.
  const produkDitampilkan = urutTermurah
    ? [...produkTersaring].sort((a, b) => a.price - b.price)
    : produkTersaring;

  const renderProduk = ({ item }) => (
    <KartuProduk
      produk={item}
      favorit={favorit.includes(item.id)}
      onTekanFavorit={() => ubahFavorit(item.id)}
      onTekan={() => router.push(`/produk/${item.id}`)}
    />
  );

  const favoritKosong = hanyaFavorit && favorit.length === 0;

  const renderKosong = () => (
    <View style={styles.wadahKosong}>
      <Ionicons
        name={favoritKosong ? 'heart-outline' : 'search-outline'}
        size={44}
        color={WARNA.teksRedup}
      />
      <Text style={styles.judulKosong}>
        {favoritKosong ? 'Belum ada favorit' : 'Produk tidak ditemukan'}
      </Text>
      <Text style={styles.keteranganKosong}>
        {favoritKosong
          ? 'Ketuk ikon hati pada kartu produk untuk menyimpannya di sini.'
          : 'Coba kata kunci atau filter lain.'}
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

        <View style={styles.barisFilter}>
          <TombolFilter
            label="Semua"
            ikon="grid-outline"
            aktif={!hanyaFavorit}
            onTekan={() => setHanyaFavorit(false)}
          />
          <TombolFilter
            label={`Favorit (${favorit.length})`}
            ikon="heart"
            aktif={hanyaFavorit}
            onTekan={() => setHanyaFavorit(true)}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daftarKategori}
          style={styles.gulirKategori}
        >
          {daftarKategori.map((kategori) => {
            const aktif = kategoriDipilih === kategori;
            return (
              <Pressable
                key={kategori}
                onPress={() => setKategoriDipilih(kategori)}
                style={[styles.chipKategori, aktif && styles.chipKategoriAktif]}
                accessibilityRole="button"
                accessibilityState={{ selected: aktif }}
              >
                <Text
                  style={[
                    styles.teksKategori,
                    aktif && styles.teksKategoriAktif,
                  ]}
                >
                  {formatLabelKategori(kategori)}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.barisInfo}>
          <Text style={styles.jumlahHasil}>
            {produkDitampilkan.length} produk ditemukan
          </Text>

          <Pressable
            onPress={() => setUrutTermurah((prev) => !prev)}
            style={[styles.tombolUrut, urutTermurah && styles.tombolUrutAktif]}
            hitSlop={6}
            accessibilityRole="button"
            accessibilityState={{ selected: urutTermurah }}
            accessibilityLabel="Urutkan berdasarkan harga termurah"
          >
            <Ionicons
              name="swap-vertical"
              size={14}
              color={urutTermurah ? '#FFFFFF' : WARNA.teksRedup}
            />
            <Text
              style={[styles.teksUrut, urutTermurah && styles.teksUrutAktif]}
            >
              Termurah
            </Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={produkDitampilkan}
        renderItem={renderProduk}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.barisGrid}
        contentContainerStyle={styles.kontenDaftar}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshing={menyegarkan}
        onRefresh={segarkan}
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
  barisFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  gulirKategori: {
    marginBottom: 10,
  },
  daftarKategori: {
    gap: 8,
    paddingVertical: 2,
  },
  chipKategori: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: WARNA.kartu,
    borderWidth: 1,
    borderColor: WARNA.garis,
  },
  chipKategoriAktif: {
    backgroundColor: WARNA.utama,
    borderColor: WARNA.utama,
  },
  teksKategori: {
    fontSize: 13,
    fontWeight: '500',
    color: WARNA.teksRedup,
  },
  teksKategoriAktif: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  barisInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  jumlahHasil: {
    fontSize: 13,
    color: WARNA.teksRedup,
    fontWeight: '500',
  },
  tombolUrut: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: WARNA.kartu,
    borderWidth: 1,
    borderColor: WARNA.garis,
  },
  tombolUrutAktif: {
    backgroundColor: WARNA.utama,
    borderColor: WARNA.utama,
  },
  teksUrut: {
    fontSize: 12,
    fontWeight: '600',
    color: WARNA.teksRedup,
  },
  teksUrutAktif: {
    color: '#FFFFFF',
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
