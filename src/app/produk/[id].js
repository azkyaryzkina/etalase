import { useCallback, useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LayarError, LayarMemuat } from '@/components/LayarStatus';
import { WARNA } from '@/constants/warna';
import { ambilDetailProduk } from '@/lib/api';

function BarisInfo({ ikon, label, nilai }) {
  return (
    <View style={styles.barisInfo}>
      <View style={styles.labelInfo}>
        <Ionicons name={ikon} size={18} color={WARNA.utama} />
        <Text style={styles.teksLabel}>{label}</Text>
      </View>
      <Text style={styles.teksNilai}>{nilai || 'Tidak tersedia'}</Text>
    </View>
  );
}

export default function HalamanDetailProduk() {
  const { id } = useLocalSearchParams();
  const idProduk = Array.isArray(id) ? id[0] : id;

  const { width: lebarLayar } = useWindowDimensions();
  const [produk, setProduk] = useState(null);
  const [memuat, setMemuat] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [indeksGambar, setIndeksGambar] = useState(0);
  const [lebarGaleri, setLebarGaleri] = useState(Math.max(lebarLayar - 32, 240));

  const muatDetail = useCallback(async () => {
    if (!idProduk) {
      setPesanError('ID produk tidak valid.');
      setMemuat(false);
      return;
    }

    setMemuat(true);
    setPesanError('');
    setIndeksGambar(0);
    try {
      const data = await ambilDetailProduk(idProduk);
      setProduk(data);
    } catch (error) {
      setPesanError(error?.message || 'Gagal memuat detail produk.');
    } finally {
      setMemuat(false);
    }
  }, [idProduk]);

  useEffect(() => {
    muatDetail();
  }, [muatDetail]);

  if (memuat) {
    return <LayarMemuat pesan="Memuat detail produk..." />;
  }

  if (pesanError || !produk) {
    return (
      <LayarError
        pesan={pesanError || 'Data produk tidak tersedia.'}
        onCobaLagi={muatDetail}
      />
    );
  }

  const daftarGambar =
    Array.isArray(produk.images) && produk.images.length > 0
      ? produk.images
      : produk.thumbnail
        ? [produk.thumbnail]
        : [];
  const adaBanyakGambar = daftarGambar.length > 1;

  const tanganiGulirGaleri = (event) => {
    if (lebarGaleri <= 0) {
      return;
    }
    const indeksBaru = Math.round(
      event.nativeEvent.contentOffset.x / lebarGaleri
    );
    const indeksValid = Math.max(
      0,
      Math.min(indeksBaru, daftarGambar.length - 1)
    );
    setIndeksGambar(indeksValid);
  };
  const kategori = produk.category
    ? produk.category.split('-').join(' ').toUpperCase()
    : 'PRODUK';
  const ratingTampil =
    typeof produk.rating === 'number' ? produk.rating.toFixed(1) : '-';
  const stokTampil =
    typeof produk.stock === 'number' ? `${produk.stock} tersedia` : '-';
  const hargaTampil =
    typeof produk.price === 'number' ? `$${produk.price}` : '-';
  const diskonTampil =
    typeof produk.discountPercentage === 'number' &&
    produk.discountPercentage > 0
      ? `-${produk.discountPercentage.toFixed(0)}%`
      : null;

  return (
    <ScrollView
      style={styles.layar}
      contentContainerStyle={styles.konten}
      showsVerticalScrollIndicator={false}
    >
      <View
        style={styles.wadahGambar}
        onLayout={(event) => {
          const lebar = event.nativeEvent.layout.width;
          if (lebar > 0) {
            setLebarGaleri(lebar);
          }
        }}
      >
        {daftarGambar.length > 0 ? (
          <>
            <ScrollView
              horizontal
              pagingEnabled
              nestedScrollEnabled
              showsHorizontalScrollIndicator={false}
              onMomentumScrollEnd={tanganiGulirGaleri}
              style={styles.galeriGulir}
            >
              {daftarGambar.map((uri, indeks) => (
                <View
                  key={`${uri}-${indeks}`}
                  style={[styles.slideGambar, { width: lebarGaleri }]}
                >
                  <Image
                    source={{ uri }}
                    style={styles.gambar}
                    resizeMode="contain"
                  />
                </View>
              ))}
            </ScrollView>

            {adaBanyakGambar ? (
              <View style={styles.barisIndikator}>
                <View style={styles.daftarTitik}>
                  {daftarGambar.map((_, indeks) => (
                    <View
                      key={indeks}
                      style={[
                        styles.titik,
                        indeks === indeksGambar && styles.titikAktif,
                      ]}
                    />
                  ))}
                </View>
                <Text style={styles.teksPosisi}>
                  {indeksGambar + 1} / {daftarGambar.length}
                </Text>
              </View>
            ) : null}
          </>
        ) : (
          <View style={styles.gambarKosong}>
            <Ionicons name="image-outline" size={56} color={WARNA.teksRedup} />
          </View>
        )}
      </View>

      <View style={styles.kartuUtama}>
        <Text style={styles.kategori}>{kategori}</Text>
        <Text style={styles.nama}>{produk.title || 'Tanpa nama'}</Text>

        <View style={styles.barisMeta}>
          <View style={styles.rating}>
            <Ionicons name="star" size={16} color={WARNA.bintang} />
            <Text style={styles.teksRating}>{ratingTampil}</Text>
          </View>
          <Text style={styles.pemisah}>•</Text>
          <Text style={styles.stok}>Stok: {stokTampil}</Text>
        </View>

        <View style={styles.barisHarga}>
          <Text style={styles.harga}>{hargaTampil}</Text>
          {diskonTampil ? (
            <View style={styles.badgeDiskon}>
              <Text style={styles.teksDiskon}>Hemat {diskonTampil}</Text>
            </View>
          ) : null}
        </View>

        <Text style={styles.subjudul}>Deskripsi</Text>
        <Text style={styles.deskripsi}>
          {produk.description || 'Deskripsi produk belum tersedia.'}
        </Text>
      </View>

      <View style={styles.kartuInfo}>
        <Text style={styles.subjudul}>Informasi Produk</Text>
        <BarisInfo
          ikon="pricetag-outline"
          label="Merek"
          nilai={produk.brand}
        />
        <BarisInfo
          ikon="shield-checkmark-outline"
          label="Garansi"
          nilai={produk.warrantyInformation}
        />
        <BarisInfo
          ikon="cube-outline"
          label="Pengiriman"
          nilai={produk.shippingInformation}
        />
        <BarisInfo
          ikon="return-up-back-outline"
          label="Pengembalian"
          nilai={produk.returnPolicy}
        />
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
    paddingBottom: 32,
    gap: 14,
  },
  wadahGambar: {
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: WARNA.garis,
    overflow: 'hidden',
  },
  galeriGulir: {
    height: 260,
  },
  slideGambar: {
    height: 260,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gambarKosong: {
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gambar: {
    width: '100%',
    height: '100%',
  },
  barisIndikator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  daftarTitik: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  titik: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: WARNA.garis,
  },
  titikAktif: {
    width: 18,
    backgroundColor: WARNA.utama,
  },
  teksPosisi: {
    fontSize: 12,
    fontWeight: '600',
    color: WARNA.teksRedup,
  },
  kartuUtama: {
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: WARNA.garis,
  },
  kategori: {
    alignSelf: 'flex-start',
    fontSize: 11,
    fontWeight: '600',
    color: WARNA.utama,
    backgroundColor: WARNA.utamaMuda,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8,
  },
  nama: {
    fontSize: 20,
    fontWeight: 'bold',
    color: WARNA.teks,
    lineHeight: 26,
    marginBottom: 10,
  },
  barisMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  teksRating: {
    fontSize: 14,
    fontWeight: '600',
    color: WARNA.teks,
  },
  pemisah: {
    color: WARNA.teksRedup,
  },
  stok: {
    fontSize: 13,
    color: WARNA.teksRedup,
  },
  barisHarga: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },
  harga: {
    fontSize: 24,
    fontWeight: 'bold',
    color: WARNA.utama,
  },
  badgeDiskon: {
    backgroundColor: WARNA.utamaMuda,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  teksDiskon: {
    fontSize: 12,
    fontWeight: '600',
    color: WARNA.utama,
  },
  subjudul: {
    fontSize: 15,
    fontWeight: '700',
    color: WARNA.teks,
    marginBottom: 8,
  },
  deskripsi: {
    fontSize: 14,
    color: WARNA.teksRedup,
    lineHeight: 21,
  },
  kartuInfo: {
    backgroundColor: WARNA.kartu,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: WARNA.garis,
  },
  barisInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: WARNA.garis,
    gap: 12,
  },
  labelInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 0,
  },
  teksLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: WARNA.teks,
  },
  teksNilai: {
    flex: 1,
    fontSize: 13,
    color: WARNA.teksRedup,
    textAlign: 'right',
    lineHeight: 19,
  },
});
